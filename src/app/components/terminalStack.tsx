"use client";

import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import styles from "./terminalStack.module.css";

type Tone = "prompt" | "text" | "dim" | "code";

interface WindowLink {
  href: string;
  label: string;
  // extra words for screen readers, appended after the visible label
  description?: string;
  kind: "page" | "file" | "external" | "mail";
}

interface TerminalWindow {
  title: string;
  shortcut?: string;
  // position and width inside the 820x760 stage
  x: number;
  y: number;
  w: number;
  // 0 = far away (small, blurred, moves little), 1 = closest
  depth: number;
  lines: [string, Tone?][];
  links?: WindowLink[];
}

interface Layout {
  scale: number;
  left: number;
  top: number;
}

const STAGE_W = 820;
const STAGE_H = 760;

const HEADER_H = 80;

/** Fits the stage next to the hero text, or above it on phones and portrait tablets. */
function getLayout(vw: number, vh: number): Layout {
  // Portrait phones and tablets have no room beside the text, but plenty above it.
  // Landscape phones are the opposite (little height), so they use the side layout.
  const stacked = vw < 1024 && vh >= vw;
  if (stacked) {
    // Must match the hero text position in mainContent.tsx (top-[55%] sm:top-[46%])
    const heroTop = vh * (vw >= 640 ? 0.46 : 0.55);
    const room = heroTop - HEADER_H - 24;
    const scale = Math.max(0.3, Math.min(1, (vw - 32) / STAGE_W, room / STAGE_H));
    return {
      scale,
      left: (vw - STAGE_W * scale) / 2,
      top: HEADER_H + Math.max(0, (room - STAGE_H * scale) / 2),
    };
  }
  const minLeft = Math.max(vw * 0.4, 540);
  const available = vw - minLeft - vw * 0.02;
  const scale = Math.max(0.3, Math.min(1.2, available / STAGE_W, (vh - 130) / STAGE_H));
  return {
    scale,
    // never let the stage run past the right edge, even when the 0.3 floor kicks in
    left: Math.min(minLeft + (available - STAGE_W * scale) / 2, vw - STAGE_W * scale - 8),
    top: Math.max(HEADER_H, (vh - 30 - STAGE_H * scale) / 2 + 10),
  };
}

export default function TerminalStack() {
  const t = useTranslations("Hero");
  const h = useTranslations("HomePage");
  const locale = useLocale();

  const stageRef = useRef<HTMLElement | null>(null);
  const [layout, setLayout] = useState<Layout | null>(null);
  const [clock, setClock] = useState("");

  // Scale the stage to the viewport
  useEffect(() => {
    const update = () => setLayout(getLayout(window.innerWidth, window.innerHeight));
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  // Parallax: write the pointer position into CSS variables (no React re-render)
  const ready = layout !== null;
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const noHover = window.matchMedia("(hover: none)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (noHover || reducedMotion) return;

    let frame = 0;
    let x = 0;
    let y = 0;
    const onMove = (e: PointerEvent) => {
      x = (e.clientX / window.innerWidth) * 2 - 1;
      y = (e.clientY / window.innerHeight) * 2 - 1;
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        stage.style.setProperty("--mx", x.toFixed(3));
        stage.style.setProperty("--my", y.toFixed(3));
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, [ready]);

  // Keys 1–4 select a window like tmux: they focus its first link (which brings the window
  // forward) and Enter opens it. Selecting never navigates, so a stray key press is harmless.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.repeat || e.metaKey || e.ctrlKey || e.altKey || !/^[1-4]$/.test(e.key)) return;
      const target = e.target as HTMLElement;
      if (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName)) return;
      stage.querySelector<HTMLElement>(`[data-shortcut="${e.key}"] a`)?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [ready]);

  // Copenhagen time for the status bar
  useEffect(() => {
    const format = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Europe/Copenhagen",
      hour: "2-digit",
      minute: "2-digit",
    });
    const tick = () => setClock(format.format(new Date()));
    tick();
    const timer = setInterval(tick, 20000);
    return () => clearInterval(timer);
  }, []);

  // Listed in boot order: lines appear one after another like a terminal starting up
  const windows = useMemo<TerminalWindow[]>(
    () => [
      {
        title: "zsh — npm run dev",
        x: 20, y: 12, w: 400, depth: 0.15,
        lines: [["$ npm run dev", "prompt"], ["> next dev", "dim"], [" "], ["▲ Next.js 14"], ["- Local:   http://localhost:3000", "dim"], ["✓ Ready in 1.8s", "prompt"]],
      },
      {
        title: "~/about", shortcut: "1",
        x: 120, y: 132, w: 360, depth: 0.55,
        lines: [["$ cat about.md", "prompt"], [t("about1")], [t("about2")], [t("about3"), "dim"]],
        links: [{ href: "/about", label: "cd ~/about", description: h("about"), kind: "page" }],
      },
      {
        title: "~/projects", shortcut: "2",
        x: 440, y: 200, w: 340, depth: 0.85,
        lines: [["$ ls projects/", "prompt"], ["spuddle/   weather_app/   fotbold/"], ["unico/     nmp/"]],
        links: [{ href: "/project", label: "cd ~/projects", description: h("project"), kind: "page" }],
      },
      {
        title: "resume.pdf", shortcut: "3",
        x: 110, y: 378, w: 300, depth: 0.65,
        lines: [["$ open resume.pdf", "prompt"], ["CV · PDF", "dim"]],
        links: [{ href: "/CV.pdf", label: "open resume.pdf", description: h("resume"), kind: "file" }],
      },
      {
        title: "contact.sh", shortcut: "4",
        x: 460, y: 466, w: 320, depth: 1,
        lines: [["$ ./contact.sh", "prompt"], [t("contactHint"), "dim"]],
        links: [
          { href: "https://github.com/junbeomwooo", label: "github", kind: "external" },
          { href: "https://www.linkedin.com/in/woojunbeom/", label: "linkedin", kind: "external" },
          { href: "mailto:junbeom2.woo@gmail.com", label: "mail", kind: "mail" },
        ],
      },
      {
        title: "whoami.tsx",
        x: 540, y: 22, w: 270, depth: 0.12,
        lines: [["export function WhoAmI() {", "code"], ["  return <Developer"], ['    stack="fullstack" />;'], ["}", "code"]],
      },
      {
        title: "git status",
        x: 160, y: 606, w: 440, depth: 0.2,
        lines: [["On branch main", "dim"], ["Your branch is up to date.", "dim"], ["nothing to commit, working tree clean", "dim"]],
      },
    ],
    [t, h],
  );

  // Boot delay: every printed line (and link row / cursor) waits 60ms more than the previous one
  let printed = 0;
  const nextDelay = () => `${(0.3 + printed++ * 0.06).toFixed(2)}s`;

  const renderLink = (link: WindowLink) => {
    const content = (
      <>
        {link.label}
        <span aria-hidden="true" className={styles.arrow}>→</span>
      </>
    );
    const className = `${styles.open} hoverable`;
    // The accessible name starts with the visible text (WCAG 2.5.3), e.g. "cd ~/about (about)"
    const ariaLabel = link.description ? `${link.label} (${link.description})` : undefined;
    if (link.kind === "page") {
      return (
        <Link key={link.href} href={link.href} className={className} aria-label={ariaLabel}>
          {content}
        </Link>
      );
    }
    const newTab = link.kind !== "mail" ? { target: "_blank", rel: "noopener noreferrer" } : {};
    return (
      <a key={link.href} href={link.href} className={className} aria-label={ariaLabel} {...newTab}>
        {content}
      </a>
    );
  };

  const rootStyle = layout
    ? ({
        "--cx": `${layout.left + (STAGE_W * layout.scale) / 2}px`,
        "--cy": `${layout.top + (STAGE_H * layout.scale) / 2}px`,
      } as CSSProperties)
    : undefined;

  return (
    <div className={styles.root} style={rootStyle}>
      <div className={styles.dots} aria-hidden="true" />

      {layout && (
        <nav
          ref={stageRef}
          aria-label={t("navLabel")}
          className={styles.stage}
          style={{ left: layout.left, top: layout.top, transform: `scale(${layout.scale})` }}
        >
          {windows.map((win, i) => {
            const isNav = Boolean(win.links);
            const winDelay = `${(0.3 + printed * 0.06 - 0.12).toFixed(2)}s`;
            const style = {
              "--x": `${win.x}px`,
              "--y": `${win.y}px`,
              "--w": `${win.w}px`,
              "--depth": win.depth,
              "--s": (0.8 + win.depth * 0.2).toFixed(3),
              // link windows stay close to opaque so their text keeps 4.5:1 contrast
              "--o": (isNav ? 0.85 + win.depth * 0.15 : 0.25 + win.depth * 0.5).toFixed(2),
              // link windows are never blurred, far decorative ones are
              "--b": isNav ? "0px" : `${((1 - win.depth) * 2).toFixed(2)}px`,
              "--z": Math.round(win.depth * 10),
              "--d": winDelay,
              "--fd": `${(-i * 1.3).toFixed(1)}s`,
            } as CSSProperties;

            return (
              <div
                key={win.title}
                className={`${styles.win} ${isNav ? styles.nav : ""}`}
                aria-hidden={isNav ? undefined : true}
                data-shortcut={win.shortcut}
                style={style}
              >
                <div className={styles.frame}>
                  <div className={styles.titleBar}>
                    <span aria-hidden="true" className={`${styles.light} ${styles.red}`} />
                    <span aria-hidden="true" className={`${styles.light} ${styles.yellow}`} />
                    <span aria-hidden="true" className={`${styles.light} ${styles.green}`} />
                    <span className={styles.title}>{win.title}</span>
                    {win.shortcut && <kbd className={styles.tag}>{win.shortcut}</kbd>}
                  </div>
                  <div className={styles.body}>
                    {win.lines.map(([text, tone = "text"], j) => (
                      <div key={j} className={`${styles.ln} ${styles[tone]}`} style={{ animationDelay: nextDelay() }}>
                        {text}
                      </div>
                    ))}
                    {win.links && (
                      <>
                        <div className={`${styles.ln} ${styles.links}`} style={{ animationDelay: nextDelay() }}>
                          {win.links.map(renderLink)}
                        </div>
                        <div
                          aria-hidden="true"
                          className={`${styles.ln} ${styles.cursorLine}`}
                          style={{ animationDelay: nextDelay() }}
                        >
                          <span className={styles.prompt}>$ </span>
                          <span className={styles.cursor} />
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </nav>
      )}

      <div className={styles.statusBar} aria-hidden="true">
        <div className={styles.statusLeft}>
          <span className={styles.session}>jw</span>
          <span className={styles.statusGroup}>
            <span className={styles.active}>0:hero*</span>
            <span>1:about</span>
            <span>2:projects</span>
            <span>3:resume</span>
            <span>4:contact</span>
          </span>
        </div>
        <span className={styles.statusGroup}>
          <span className={styles.keyHint}>
            press <span className={styles.active}>1–4</span> · <span className={styles.active}>↵</span> open
          </span>
          <span>⎇ main</span>
          <span>{locale.toUpperCase()}</span>
          {clock && <span>CPH {clock}</span>}
        </span>
      </div>
    </div>
  );
}
