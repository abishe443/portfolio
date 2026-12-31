"use client";
import {
  onScrollFrame,
  requestScrollFrame as scheduleScroll,
} from "@/lib/scrollFrame";

import { type ReactNode, useEffect, useRef, useState } from "react";
import { ArrowUp, ArrowUpRight, Search, X } from "lucide-react";
import { navigationItems, profile } from "@/data/profile";
import { featuredProjects, projects } from "@/data/projects";

const replies: Record<string, ReactNode> = {
  help: "Available commands: help, about, projects, contact, clear",
  about: profile.role + " · " + profile.introduction,
  projects: [
    ...featuredProjects.filter(p => !p.caseStudy && p.liveUrl).map(project => (
      <span key={project.slug}>
        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">{project.title} ↗</a>
        {project.summary}
      </span>
    )),
    ...projects.map((project) => (
      <span key={project.slug}>
        <a href={"/projects/" + project.slug}>{project.title} ↗</a>
        {project.summary}
      </span>
    )),
  ],
  contact: profile.contactChannels
    .filter((item) => item.value)
    .map(({ id, label, value }) => {
      const email = id === "email";
      const handle = email ? value : value.replace(/\/$/, "").split("/").pop();
      return (
        <a
          key={id}
          href={email ? "mailto:" + value : value}
          target={email ? undefined : "_blank"}
          rel="noopener noreferrer"
        >
          {email ? value : label + " · " + handle + " ↗"}
        </a>
      );
    }),
};

export function ConsoleTools({ hasCV }: { hasCV: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const top = useRef<HTMLAnchorElement>(null);
  const threshold = useRef<HTMLSpanElement>(null);
  const [visible, setVisible] = useState(false);
  const [terminal, setTerminal] = useState(false);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const [history, setHistory] = useState<string[]>([]);
  const choices = [
    ...navigationItems,
    ...projects.map(project => ({ id: project.slug, label: project.title + " case study" })),
    { id: "theme", label: "Switch theme" },
    { id: "resume", label: hasCV ? "Download résumé" : "Résumé unavailable" },
    { id: "terminal", label: "Open terminal" },
  ].filter((item) =>
    (item.label + " " + item.id + (item.id === "resume" ? " cv" : ""))
      .toLowerCase()
      .includes(query.toLowerCase().trim()),
  );
  function open(shell: boolean) {
    setTerminal(shell);
    setQuery("");
    setSelected(0);
    if (!dialog.current?.open) dialog.current?.showModal();
    input.current?.focus();
  }
  useEffect(() => {
    const commands = () => open(false),
      shell = () => open(true);
    function shortcut(e: KeyboardEvent) {
      if (!(e.ctrlKey || e.metaKey) || e.key.toLowerCase() !== "k") return;
      e.preventDefault();
      if (e.repeat) return;
      if (dialog.current?.open) dialog.current.close();
      else if (!document.querySelector("dialog[open]")) commands();
    }
    const nativeTimeline = CSS.supports("animation-timeline:scroll()");
    const reduced = matchMedia("(prefers-reduced-motion:reduce)");
    const marker = threshold.current;
    const edge = marker && "IntersectionObserver" in window
      ? new IntersectionObserver(([entry]) => setVisible(entry.boundingClientRect.bottom < 0))
      : null;
    if (edge && marker) edge.observe(marker);
    let height = 0;
    function update() {
      const button = top.current;
      if (!button) return;
      const shouldShow = scrollY > 340;
      if (!edge) setVisible(shouldShow);
      const distance = height - innerHeight;
      if ((!nativeTimeline || reduced.matches) && shouldShow)
        button.style.setProperty(
          "--progress",
          String(distance > 0 ? Math.min(1, scrollY / distance) : 0),
        );
    }

    function measure() {
      height = document.documentElement.scrollHeight;
      scheduleScroll();
    }
    const observer = new ResizeObserver(measure);
    let stopScroll: (() => void) | undefined;
    function subscribe() {
      stopScroll?.();
      observer.disconnect();
      window.removeEventListener("resize", scheduleScroll);
      if (edge && nativeTimeline && !reduced.matches) {
        top.current?.style.removeProperty("--progress");
        return;
      }
      stopScroll = onScrollFrame(update);
      observer.observe(document.body);
      window.addEventListener("resize", scheduleScroll);
      measure();
    }
    reduced.addEventListener("change", subscribe);
    subscribe();
    window.addEventListener("open-commands", commands);
    window.addEventListener("open-terminal", shell);
    window.addEventListener("keydown", shortcut);
    return () => {
      edge?.disconnect();
      observer.disconnect();
      reduced.removeEventListener("change", subscribe);

      window.removeEventListener("open-commands", commands);
      window.removeEventListener("open-terminal", shell);
      window.removeEventListener("keydown", shortcut);
      stopScroll?.();
      window.removeEventListener("resize", scheduleScroll);
    };
  }, []);
  useEffect(() => {
    const log = dialog.current?.querySelector("[role=log]");
    if (log) log.scrollTop = log.scrollHeight;
  }, [history, terminal]);
  function execute(command: string) {
    const cmd = command.trim().toLowerCase();
    if (!cmd) return;
    if (cmd === "clear") setHistory([]);
    else setHistory((old) => [...old.slice(-9), cmd]);
    setQuery("");
    if (!matchMedia("(pointer:coarse)").matches) input.current?.focus();
  }
  function run(id: string) {
    if (id === "terminal") {
      open(true);
      return;
    }
    dialog.current?.close();
    if (id === "theme") {
      document.querySelector<HTMLButtonElement>("[data-theme-toggle]")?.click();
      return;
    }
    if (id === "resume" && hasCV) {
      const link = document.createElement("a");
      link.href = profile.cv.filePath;
      link.download = "";
      link.click();
      return;
    }
    if (projects.some(project => project.slug === id)) {
      window.location.assign("/projects/" + id);
      return;
    }
    const section = document.getElementById(id);
    if (section) {
      window.history.pushState(null, "", "#" + id);
      section.tabIndex = -1;
      section.focus({ preventScroll: true });
      section.scrollIntoView();
    } else window.location.assign("/#" + id);
  }
  return (
    <>
      <span ref={threshold} aria-hidden="true" className="pointer-events-none absolute top-0 h-[340px] w-px" />
      <a
        href="#page-start"
        ref={top}
        data-visible={visible || undefined}
        aria-hidden={!visible}
        tabIndex={visible ? undefined : -1}
        aria-label="Back to top"
        className="return-top"
        onClick={(e) => {
          e.preventDefault();
          const reduceMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)",
          ).matches;
          document.querySelector<HTMLElement>("header a[href='/#home']")?.focus({ preventScroll: true });
          window.scrollTo({
            top: 0,
            behavior: reduceMotion ? "auto" : "smooth",
          });
          if (location.hash) {
            window.history.replaceState(null, "", location.pathname + location.search);
          }
        }}
      >
        <span>cd ~</span>
        <i className="ring-half" aria-hidden />
        <i className="ring-half ring-end" aria-hidden />
        <ArrowUp size={18} aria-hidden className="return-top-arrow" />
      </a>
      <dialog
        ref={dialog}
        className="console-box"
        aria-label={terminal ? "Terminal" : "Command menu"}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
      >
        <div className="console-inner">
          <div className="console-heading">
            <span className="console-title">
              {terminal ? (
                <>
                  <i className="console-status-dot" aria-hidden="true" />
                  <span>~/portfolio</span>
                </>
              ) : (
                <span>Commands</span>
              )}
            </span>
            <button
              type="button"
              aria-label="Close"
              onClick={() => dialog.current?.close()}
            >
              <X size={18} />
            </button>
          </div>
          {terminal && (
            <div className="console-log" role="log">
              <p>Type a command or choose one below.</p>
              {history.map((line, i) => (
                <p key={i}>
                  <strong>$ {line}</strong>
                  {Object.hasOwn(replies, line)
                    ? replies[line]
                    : "Unknown command. Type help."}
                </p>
              ))}
            </div>
          )}
          {terminal && (
            <div
              className="shell-shortcuts"
              role="group"
              aria-label="Terminal commands"
            >
              {Object.keys(replies).map((cmd) => (
                <button key={cmd} type="button" onClick={() => execute(cmd)}>
                  {cmd}
                </button>
              ))}
              {history.length > 0 && (
                <button type="button" onClick={() => execute("clear")}>
                  clear
                </button>
              )}
            </div>
          )}
          <form
            className={terminal ? "is-terminal" : undefined}
            onSubmit={(e) => {
              e.preventDefault();
              if (terminal) execute(query);
              else if (choices[selected]) run(choices[selected].id);
            }}
          >
            {terminal ? (
              <span className="console-prompt" aria-hidden>
                $
              </span>
            ) : (
              <Search size={18} aria-hidden />
            )}
            <input
              id="console-dialog-input"
              name={terminal ? "terminal-command" : "command-search"}
              ref={input}
              value={query}
              aria-label={terminal ? "Terminal command" : "Search commands"}
              placeholder={
                terminal ? "Type a command" : "Search sections or actions…"
              }
              autoComplete="off"
              spellCheck={false}
              maxLength={120}
              onChange={(e) => {
                setQuery(e.target.value);
                setSelected(0);
              }}
              onKeyDown={(e) => {
                if (
                  terminal ||
                  !choices.length ||
                  !["ArrowDown", "ArrowUp"].includes(e.key)
                )
                  return;
                e.preventDefault();
                const next =
                  (selected +
                    (e.key === "ArrowDown" ? 1 : -1) +
                    choices.length) %
                  choices.length;
                setSelected(next);
                document
                  .getElementById("cmd-" + next)
                  ?.scrollIntoView({ block: "nearest" });
              }}
            />
            <button aria-label="Run command">↵</button>
          </form>
          {!terminal && (
            <div className="command-hint" aria-hidden="true">
              <span>
                <kbd>↑</kbd> <kbd>↓</kbd> Navigate
              </span>
              <span>
                <kbd>Enter</kbd> Select
              </span>
              <span>
                <kbd>Esc</kbd> Close
              </span>
            </div>
          )}
          {!terminal && (
            <span role="status" className="sr-only">
              {choices[selected]?.label ?? "No matching commands"}
            </span>
          )}
          {!terminal && (
            <div className="choices">
              {choices.length === 0 ? (
                <div className="choices-empty">
                  <Search size={16} aria-hidden="true" />
                  <p>No matching commands for &ldquo;{query.trim()}&rdquo;</p>
                </div>
              ) : (
                choices.map(({ id, label }, i) => (
                  <button
                    key={id}
                    id={"cmd-" + i}
                    type="button"
                    onFocus={() => setSelected(i)}
                    data-selected={selected === i}
                    onClick={() => run(id)}
                  >
                    {label}
                    <ArrowUpRight size={15} />
                  </button>
                ))
              )}
            </div>
          )}
        </div>
      </dialog>
    </>
  );
}
