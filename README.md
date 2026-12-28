# Abishek Khanal — Personal Portfolio

A minimalist, Swiss-grid inspired personal portfolio website for **Abishek Khanal** (*BIT Student & Aspiring Web Developer*), built with Next.js (App Router), React, TypeScript, Tailwind CSS v4, Motion, and Lucide Icons.

---

## 1. Project Overview

- **Default Theme:** Warm Paper light mode (`#FAFAF8`) with Deep Cobalt (`#1D4ED8`) accent
- **Dark Mode:** Built-in accessible toggle persisted in `localStorage` with zero-flash initialization
- **Honest Content:** Zero fabricated projects, experience, achievements, or arbitrary skill percentage bars
- **Ready to Grow:**
  - Skills are honestly classified as `Familiar` with optional `projectSlug` and `proofUrl` hooks
  - Projects show a transparent **"Projects Coming Soon"** state while keeping a complete dynamic showcase grid and `/projects/[slug]` case-study route ready
  - `Experience` and `Achievements` sections are built in and hidden until real entries are added
  - Contact form integrates with **Formspree** via environment variable and explicitly warns it is not configured until a real endpoint is supplied

---

## 2. Technologies Used

- **Framework:** Next.js 15 (App Router)
- **UI Library:** React 19 & TypeScript
- **Styling:** Tailwind CSS v4
- **Animation:** Motion (respects `prefers-reduced-motion`)
- **Icons:** Lucide Icons
- **Typography:** `Inter` & `JetBrains Mono` via `next/font/google`
- **Contact Form:** Formspree (environment-configured, disabled until set)

---

## 3. Local Installation

### Prerequisites
- Node.js 20+ (tested on v22)
- npm 10+

### Install Dependencies

```bash
git clone https://github.com/abishe443/portfolio.git
cd portfolio
npm ci
```

*(For fresh development installs, `npm install` also works. On Windows PowerShell, use `npm.cmd` if execution policy blocks `npm.ps1`.)*

---

## 4. Running the Development Server

```bash
cp .env.example .env.local
npm run dev
```

*(On Windows PowerShell: `Copy-Item .env.example .env.local` and `npm.cmd run dev`.)*

Open `http://localhost:3000` in your browser.

---

## 5. Environment Variable Configuration

Copy `.env.example` to `.env.local` (never commit `.env.local` or secrets to GitHub):

| Variable | Purpose | Required? |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_SITE_URL` | Your deployed canonical URL (e.g., `https://your-domain.com`, no trailing slash). Enables canonical metadata, `sitemap.xml`, `robots.txt` sitemap reference, and `url` in `Person` JSON-LD. | Optional (recommended for production) |
| `NEXT_PUBLIC_FORMSPREE_ENDPOINT` | Your Formspree form endpoint (e.g., `https://formspree.io/f/yourFormId`). Until configured, the contact form explicitly warns that it is not configured and disables submission. | Optional until ready for live messages |

### Setting Up Formspree
1. Sign up at [https://formspree.io](https://formspree.io) and create a form.
2. Copy the form endpoint URL (e.g., `https://formspree.io/f/abcd1234`).
3. Add `NEXT_PUBLIC_FORMSPREE_ENDPOINT=https://formspree.io/f/abcd1234` to `.env.local` (local) or Vercel **Project Settings → Environment Variables** (production).
4. Rebuild and redeploy so Next.js picks up the public environment variable.

---

## 6. Running Production Checks

Run these checks before pushing changes or deploying:

```bash
npm run typecheck
npm run lint
npm run build
npm run start
```

*(On Windows PowerShell: `npm.cmd run typecheck`, `npm.cmd run lint`, `npm.cmd run build`.)*

---

## 7. GitHub Workflow

Repository: `https://github.com/abishe443/portfolio.git`

```bash
# Check status
git status

# Create a feature branch or commit cleanly
git add .
git commit -m "Describe your update"

# Push updates to GitHub
git push origin main
```

When connected to Vercel, every push to `main` triggers an automatic production deployment, and pull requests receive preview deployments.

**Never commit:** `node_modules/`, `.next/`, `.env`, `.env.local`, private API keys, tokens, or credentials.

---

## 8. Deploying to Vercel

Next.js is automatically detected by Vercel — no custom `vercel.json` is required.

1. Push this repository to GitHub (`https://github.com/abishe443/portfolio`).
2. Sign in to [Vercel](https://vercel.com) and click **Add New → Project**.
3. Import the `abishe443/portfolio` GitHub repository.
4. Keep the detected defaults:
   - **Framework Preset:** Next.js
   - **Install Command:** `npm ci` (or default `npm install`)
   - **Build Command:** `npm run build`
   - **Output Directory:** `.next` (default)
5. Under **Environment Variables**, add when ready:
   - `NEXT_PUBLIC_SITE_URL` *(set to your live Vercel or custom domain URL after first deploy)*
   - `NEXT_PUBLIC_FORMSPREE_ENDPOINT` *(leave unset to keep the contact form transparently disabled until ready)*
6. Click **Deploy**. After the first deploy, set `NEXT_PUBLIC_SITE_URL` and redeploy once so `sitemap.xml`, `robots.txt`, and canonical URLs include your real domain.

---

## 9. Adding Projects & Updating Personal Information

All editable content lives under `src/data/`:

| File | Purpose |
| :--- | :--- |
| `src/data/profile.ts` | Display name, intro, About bio, personal note placeholder, Email/GitHub/LinkedIn, photo/CV config, feature flags (`showExperience`, `showAchievements`, `showLocation`, `projectsMode`) |
| `src/data/skills.ts` | Skill categories, confirmed proficiency levels (`Currently Learning` / `Familiar` / `Working Knowledge` / `Proficient`), optional `projectSlug` or `proofUrl` |
| `src/data/projects.ts` | Real project entries (screenshots inside `public/images/projects/`) |
| `src/data/education.ts` | BIT degree details, institution, dates, coursework, milestones |
| `src/data/journey.ts` | Personal learning timeline milestones |
| `src/data/optional.ts` | Real `experience` and `achievements` items (enable flags in `src/data/profile.ts` after adding) |

### Adding a Real Project
1. Save your project screenshot in `public/images/projects/my-project.png`.
2. Add a `Project` object inside `src/data/projects.ts` (an example template is commented right inside the file).
3. The **Projects** section automatically switches from **Coming Soon** to the full filterable Grid/List showcase with working `/projects/[slug]` case-study pages.

---

## 10. Updating the CV and Profile Photograph

### Profile Photograph
1. Place your photo at `public/images/profile.jpg` (recommended: square or 4:5 portrait, compressed under 300 KB).
2. Open `src/data/profile.ts` and update:
   ```ts
   avatar: {
     src: "/images/profile.jpg",
     alt: "Portrait of Abishek Khanal",
     isAvailable: true,
   },
   ```

### CV / Resume PDF
Place the real PDF at `public/cv/abishek-khanal-cv.pdf` and rebuild. The homepage checks for the file during rendering. When present, the hero offers Download CV and the Education section offers View CV and Download CV. Otherwise the resume card displays CV Coming Soon.

---

## Project Structure

```text
src/
├── app/
│   ├── globals.css              # Design tokens, light/dark themes, Swiss grid helpers
│   ├── layout.tsx               # Root layout, Google Fonts, SEO, Person JSON-LD, theme init
│   ├── page.tsx                 # Main portfolio page
│   ├── not-found.tsx            # 404 page
│   ├── robots.ts                # Robots configuration
│   ├── sitemap.ts               # Dynamic sitemap (active when NEXT_PUBLIC_SITE_URL is set)
│   └── projects/[slug]/page.tsx # Dynamic case-study route ready for real projects
├── components/                  # Modular React components for every section & UI control
├── data/                        # Editable personal content files
├── lib/                         # SEO JSON-LD builder & validators
└── types/                       # Shared TypeScript interfaces
```
