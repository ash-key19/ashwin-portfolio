"use client";

import { useEffect, useRef, useCallback } from "react";

/* ─── Constants ─────────────────────────────────────────────── */
const DESKTOP_RADIUS = 235;
const MOBILE_RADIUS = 150;

/* ─── Monogram SVG ──────────────────────────────────────────── */
function AshwinMonogram() {
  return (
    <svg
      width="38"
      height="38"
      viewBox="0 0 38 38"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Ashwin S — Home"
      role="img"
    >
      {/* Angular "A" — custom geometric monogram */}
      <path
        d="M19 4L6 34h4.5l3.2-7.5h12.6L29.5 34H34L19 4z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="bevel"
      />
      {/* Crossbar with offset for unique character */}
      <line
        x1="12.5"
        y1="22"
        x2="25.5"
        y2="22"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      {/* Small angular accent — makes it distinct */}
      <path
        d="M19 4L21.5 9.5"
        stroke="currentColor"
        strokeWidth="1.0"
        strokeLinecap="round"
      />
    </svg>
  );
}

/* ─── Component ─────────────────────────────────────────────── */
export function GlassHero() {
  const heroRef = useRef<HTMLElement>(null);
  const revealRef = useRef<HTMLDivElement>(null);

  /* Pointer state – never triggers React re-renders */
  const rawPos = useRef({ x: -999, y: -999 });
  const smoothPos = useRef({ x: -999, y: -999 });
  const currentRadius = useRef(0);
  const targetRadius = useRef(0);
  const isTouching = useRef(false);
  const frameId = useRef<number>(0);

  /* ── Animation loop ────────────────────────────────────────── */
  const loop = useCallback(() => {
    const el = heroRef.current;
    if (!el) {
      frameId.current = requestAnimationFrame(loop);
      return;
    }

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const posFactor = prefersReduced ? 1 : 0.14;
    const radFactor = prefersReduced ? 1 : 0.12;

    /* Interpolate position */
    smoothPos.current.x +=
      (rawPos.current.x - smoothPos.current.x) * posFactor;
    smoothPos.current.y +=
      (rawPos.current.y - smoothPos.current.y) * posFactor;

    /* Interpolate radius */
    currentRadius.current +=
      (targetRadius.current - currentRadius.current) * radFactor;

    /* Write CSS variables directly */
    el.style.setProperty("--reveal-x", `${smoothPos.current.x}px`);
    el.style.setProperty("--reveal-y", `${smoothPos.current.y}px`);
    el.style.setProperty("--reveal-radius", `${currentRadius.current}px`);

    frameId.current = requestAnimationFrame(loop);
  }, []);

  /* ── Event handlers ────────────────────────────────────────── */
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    frameId.current = requestAnimationFrame(loop);

    const getRadius = () =>
      window.innerWidth >= 768 ? DESKTOP_RADIUS : MOBILE_RADIUS;

    const onPointerEnter = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      rawPos.current = { x: e.clientX, y: e.clientY };
      smoothPos.current = { x: e.clientX, y: e.clientY };
      targetRadius.current = getRadius();
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "mouse") {
        rawPos.current = { x: e.clientX, y: e.clientY };
        targetRadius.current = getRadius();
      }
    };

    const onPointerLeave = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      targetRadius.current = 0;
    };

    const onTouchStart = (e: TouchEvent) => {
      isTouching.current = true;
      const t = e.touches[0];
      rawPos.current = { x: t.clientX, y: t.clientY };
      smoothPos.current = { x: t.clientX, y: t.clientY };
      targetRadius.current = getRadius();
    };

    const onTouchMove = (e: TouchEvent) => {
      const t = e.touches[0];
      rawPos.current = { x: t.clientX, y: t.clientY };
    };

    const onTouchEnd = () => {
      isTouching.current = false;
      targetRadius.current = 0;
    };

    hero.addEventListener("pointerenter", onPointerEnter);
    hero.addEventListener("pointermove", onPointerMove);
    hero.addEventListener("pointerleave", onPointerLeave);
    hero.addEventListener("touchstart", onTouchStart, { passive: true });
    hero.addEventListener("touchmove", onTouchMove, { passive: true });
    hero.addEventListener("touchend", onTouchEnd);

    return () => {
      cancelAnimationFrame(frameId.current);
      hero.removeEventListener("pointerenter", onPointerEnter);
      hero.removeEventListener("pointermove", onPointerMove);
      hero.removeEventListener("pointerleave", onPointerLeave);
      hero.removeEventListener("touchstart", onTouchStart);
      hero.removeEventListener("touchmove", onTouchMove);
      hero.removeEventListener("touchend", onTouchEnd);
    };
  }, [loop]);

  return (
    <main
      ref={heroRef}
      className="hero-main relative w-screen h-screen overflow-hidden"
      style={{ cursor: "none" }}
    >
      {/* ── Layer 1: Base portrait ───────────────────────────── */}
      <div
        className="hero-bg-layer anim-base-portrait absolute inset-0"
        aria-hidden="true"
        style={{
          backgroundImage: "url(/images/Base_image_desktop.png)",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
        }}
      />

      {/* ── Layer 2: Reveal portrait ─────────────────────────── */}
      <div
        ref={revealRef}
        className="hero-bg-layer reveal-layer absolute inset-0"
        aria-hidden="true"
        style={{
          backgroundImage: "url(/images/Reveal_image_desktop.png)",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
        }}
      />

      {/* ── Layer 3: Technical grid + large circle ───────────── */}
      <div
        className="hero-bg-layer tech-grid absolute inset-0 pointer-events-none"
        aria-hidden="true"
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="tech-circle" />
        </div>
      </div>

      {/* ── Layer 4: Headline and copy ───────────────────────── */}
      <section className="hero-copy-layer absolute inset-0 pointer-events-none">
        {/* Heading */}
        <div
          className="hero-heading absolute pointer-events-auto"
          style={{
            top: "34%",
            left: "max(5.6vw, 2rem)",
            maxWidth: "min(58vw, 720px)",
          }}
        >
          <h1
            className="font-sans font-light"
            style={{
              fontSize: "clamp(5.4rem, 6.2vw, 6.8rem)",
              lineHeight: 0.93,
              letterSpacing: "-0.085em",
              color: "rgba(22, 22, 40, 0.88)",
            }}
          >
            <span className="anim-headline-1 block">Engineering</span>
            <span className="anim-headline-2 block">
              Intelligent Solutions.
            </span>
          </h1>
        </div>

        {/* Intro copy + CTA */}
        <div
          className="hero-intro anim-intro absolute pointer-events-auto"
          style={{
            bottom: "max(6vh, 3rem)",
            left: "max(5.6vw, 2rem)",
            maxWidth: "min(42vw, 480px)",
          }}
        >
          <p
            className="font-sans font-light"
            style={{
              fontSize: "clamp(0.78rem, 0.92vw, 0.92rem)",
              lineHeight: 1.65,
              color: "rgba(30, 30, 50, 0.62)",
              marginBottom: "1.5rem",
            }}
          >
            I&apos;m Ashwin S, a pre-final year Computer Science &amp;
            Engineering undergraduate specializing in Artificial Intelligence
            &amp; Machine Learning at Jeppiaar Engineering College. I enjoy
            building intelligent software, scalable AI systems, modern web
            applications, and continuously exploring cybersecurity and emerging
            technologies through practical innovation.
          </p>
          <a href="#projects" className="cta-btn">
            View My Projects
          </a>
        </div>

        {/* Manifesto — right side */}
        <div
          className="anim-manifesto absolute pointer-events-none hidden md:block"
          style={{
            bottom: "max(6vh, 3rem)",
            right: "max(5.6vw, 2rem)",
            textAlign: "right",
          }}
        >
          <p
            className="font-mono"
            style={{
              fontSize: "0.68rem",
              lineHeight: 1.9,
              letterSpacing: "0.12em",
              color: "rgba(30, 30, 50, 0.38)",
              textTransform: "uppercase",
            }}
          >
            AI • ML
            <br />
            BUILD
            <br />
            LEARN
          </p>
        </div>
      </section>

      {/* ── Layer 5: Navigation ──────────────────────────────── */}
      <header className="anim-nav absolute inset-x-0 top-0 z-50">
        <nav
          className="flex items-center justify-between"
          style={{
            paddingTop: "max(2.5rem, env(safe-area-inset-top))",
            paddingLeft: "max(5.6vw, 2rem)",
            paddingRight: "max(5.6vw, 2rem)",
          }}
          aria-label="Main navigation"
        >
          {/* Brand */}
          <a
            href="/"
            className="flex items-center gap-2 min-h-[44px] min-w-[44px] justify-center"
            style={{ color: "rgba(22, 22, 40, 0.85)" }}
            aria-label="Ashwin S — Home"
          >
            <AshwinMonogram />
            <span
              className="font-sans font-medium hidden sm:inline"
              style={{
                fontSize: "0.82rem",
                letterSpacing: "0.06em",
              }}
            >
              Ashwin S
            </span>
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#about" className="nav-link">
              About
            </a>
            <a href="#skills" className="nav-link">
              Skills
            </a>
            <a href="#projects" className="nav-link">
              Projects
            </a>
            <a href="#contact" className="nav-link">
              Contact
            </a>
          </div>

          {/* Social + CTA */}
          <div className="flex items-center gap-4">
            {/* GitHub */}
            <a
              href="https://github.com/ash-key19"
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex items-center justify-center min-h-[44px] min-w-[44px]"
              aria-label="GitHub profile"
              style={{ color: "rgba(30, 30, 50, 0.55)" }}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
              </svg>
            </a>

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/ashwin-s-93a255361"
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex items-center justify-center min-h-[44px] min-w-[44px]"
              aria-label="LinkedIn profile"
              style={{ color: "rgba(30, 30, 50, 0.55)" }}
            >
              <svg
                width="19"
                height="19"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </a>

            {/* Contact CTA */}
            <a
              href="mailto:ashwinsudha077@gmail.com"
              className="cta-btn cta-btn-nav"
            >
              Contact Me
            </a>
          </div>
        </nav>
      </header>

      {/* ── Custom cursor dot (desktop only) ─────────────────── */}
      <div
        className="hidden md:block fixed pointer-events-none z-[100]"
        aria-hidden="true"
        style={{
          width: "8px",
          height: "8px",
          borderRadius: "50%",
          background: "rgba(30, 40, 60, 0.35)",
          transform: "translate(-50%, -50%)",
          left: "var(--reveal-x)",
          top: "var(--reveal-y)",
        }}
      />
    </main>
  );
}
