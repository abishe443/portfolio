import assert from "node:assert/strict";
import test from "node:test";

const origin = new URL(process.env.TEST_ORIGIN || "http://127.0.0.1:3240");
const canonical = new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://www.abishekkhanal.com.np");
const preview = process.env.TEST_PREVIEW === "1";
const read = (path) => fetch(new URL(path, origin), { redirect: "manual", signal: AbortSignal.timeout(20000) });

for (const path of ["/", "/projects/developer-console", "/projects/nepal-360"]) {
  test(path + " has working metadata, headers and internal links", async () => {
    const response = await read(path);
    assert.equal(response.status, 200);
    assert.equal(response.headers.get("x-content-type-options"), "nosniff");
    assert.equal(response.headers.get("x-frame-options"), "DENY");
    assert.match(response.headers.get("content-security-policy") || "", /frame-ancestors 'none'/);
    const html = await response.text();
    assert.doesNotMatch(html, /\.vercel\.app\b/i);
    assert.equal((html.match(/<h1\b/g) || []).length, 1);
    assert.match(html, /<title>[^<]*Abishek Khanal/);
    if (path === "/projects/nepal-360") {
      for (const page of ["map", "adventure", "culture"]) {
        assert.ok(html.includes('href="https://nepal360.abishekkhanal.com.np/' + page + '"'));
      }
    }
    const canonicalHref = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
    assert.equal(new URL(canonicalHref).href, new URL(path, canonical).href);
    const robots = html.match(/<meta name="robots" content="([^"]+)"/)?.[1];
    assert.ok(robots);
    assert.equal(robots.includes("noindex"), preview);
    assert.equal((response.headers.get("x-robots-tag") || "").includes("noindex"), preview);
    assert.doesNotMatch(html, /googletagmanager\.com|google-analytics\.com|\/_vercel\/insights\/script/);
    for (const [name, token] of [
      ["google-site-verification", process.env.GOOGLE_SITE_VERIFICATION],
      ["msvalidate.01", process.env.BING_SITE_VERIFICATION],
    ]) {
      if (preview) assert.ok(!html.includes('name="' + name + '"'));
      else if (token) assert.ok(html.includes('name="' + name + '" content="' + token.trim() + '"'));
    }
    if (path === "/") {
      assert.ok(html.includes('href="/projects/nepal-360"'));
      assert.match(html, /<a [^>]*href="\/projects\/developer-console"/);
      assert.match(html, /<a [^>]*href="https:\/\/nepal360\.abishekkhanal\.com\.np\//);
      assert.match(html, /<a [^>]*href="mailto:/);
    }
    const graph = JSON.parse(html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)?.[1])["@graph"];
    assert.ok(graph.some(item => item["@type"] === (path === "/" ? "ProfilePage" : "CreativeWork")));
    if (path === "/") {
      const person = graph.find(item => item["@type"] === "Person");
      assert.equal(person.givenName + " " + person.familyName, "Abishek Khanal");
      assert.equal(graph.find(item => item["@type"] === "ProfilePage").mainEntity["@id"], person["@id"]);
      const list = graph.find(item => item["@type"] === "ItemList");
      assert.equal(list.numberOfItems, list.itemListElement.length);
      assert.ok(list.itemListElement.some(entry => entry.item.name === "NEPAL 360"));
    }
    const image = new URL(html.match(/<meta property="og:image" content="([^"]+)"/)[1], canonical);
    const card = await read(image.pathname + image.search);
    assert.equal(card.status, 200);
    assert.match(card.headers.get("content-type"), /^image\//);
    for (const [, href] of html.matchAll(/<a\b[^>]*? href="([^"]+)"/g)) {
      const link = new URL(href, new URL(path, origin));
      if (link.origin !== origin.origin) continue;
      const target = link.pathname === path ? html : await (async () => {
        const page = await read(link.pathname);
        assert.equal(page.status, 200, href);
        return link.hash ? page.text() : "";
      })();
      if (link.hash) assert.ok(target.includes('id="' + link.hash.slice(1) + '"'), href);
    }
  });
}

test("discovery files, CV, redirects and missing pages", async () => {
  const sitemap = await (await read("/sitemap.xml")).text();
  assert.ok(sitemap.includes(new URL("/projects/nepal-360", canonical).href));
  assert.ok(sitemap.includes(new URL("/projects/developer-console", canonical).href));
  assert.ok((await (await read("/robots.txt")).text()).includes(canonical.origin + "/sitemap.xml"));
  const links = await (await read("/llms.txt")).text();
  assert.ok(links.includes("[NEPAL 360](https://nepal360.abishekkhanal.com.np/)"));
  assert.equal((await (await read("/manifest.webmanifest")).json()).start_url, "/");
  const pdf = await read("/cv/abishek-khanal-cv.pdf");
  assert.equal(pdf.headers.get("content-type"), "application/pdf");
  const cv = Buffer.from(await pdf.arrayBuffer());
  assert.equal(cv.subarray(0, 5).toString(), "%PDF-");
  for (const url of ["https://www.abishekkhanal.com.np/", "https://nepal360.abishekkhanal.com.np/"]) {
    assert.ok(cv.includes(url), "Missing CV link: " + url);
  }
  assert.equal((await read("/projects/developer-console/")).status, 308);
  assert.equal((await read("/missing-launch-check")).status, 404);
});
