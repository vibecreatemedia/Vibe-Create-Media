"use client";

import { useEffect, useRef } from "react";

type CursorMode = "default" | "link" | "button" | "project" | "video" | "hidden";
type SocialBrand = "instagram" | "linkedin" | "youtube";

interface Particle {
  el: HTMLSpanElement;
  x: number;
  y: number;
  vx: number;
  vy: number;
  rotation: number;
  rotationSpeed: number;
  size: number;
  age: number;
  life: number;
}

const MAX_PARTICLES = 10;
const SPAWN_MIN_DISTANCE = 38;
const SPAWN_MIN_INTERVAL_MS = 90;

const BRANDS: SocialBrand[] = ["instagram", "linkedin", "youtube"];

function createSocialIconMarkup(brand: SocialBrand, uid: number): string {
  if (brand === "instagram") {
    const gradId = `vcm-ig-${uid}`;
    return `
      <svg viewBox="0 0 24 24" width="100%" height="100%" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id="${gradId}" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#F58529" />
            <stop offset="45%" stop-color="#DD2A7B" />
            <stop offset="78%" stop-color="#8134AF" />
            <stop offset="100%" stop-color="#515BD4" />
          </linearGradient>
        </defs>
        <path fill="url(#${gradId})" d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0 3.678c-3.405 0-6.162 2.76-6.162 6.162 0 3.405 2.76 6.162 6.162 6.162 3.405 0 6.162-2.76 6.162-6.162 0-3.405-2.76-6.162-6.162-6.162zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405c0 .795-.646 1.44-1.44 1.44-.795 0-1.44-.646-1.44-1.44 0-.794.646-1.439 1.44-1.439.793-.001 1.44.645 1.44 1.439z" />
      </svg>
    `;
  }

  if (brand === "linkedin") {
    return `
      <svg viewBox="0 0 24 24" width="100%" height="100%" aria-hidden="true" focusable="false">
        <rect x="0.5" y="0.5" width="23" height="23" rx="4.5" fill="#0A66C2" />
        <path fill="#FFFFFF" d="M8.05 18.6H5.27V9.65h2.78v8.95zM6.66 8.43a1.61 1.61 0 1 1 0-3.22 1.61 1.61 0 0 1 0 3.22zm12.07 10.17h-2.78v-4.35c0-1.04-.02-2.37-1.45-2.37-1.45 0-1.67 1.13-1.67 2.3v4.42H10.05V9.65h2.67v1.22h.04c.37-.7 1.28-1.45 2.63-1.45 2.82 0 3.34 1.85 3.34 4.26v4.92z" />
      </svg>
    `;
  }

  // YouTube authentic mark with crisp white play triangle
  return `
    <svg viewBox="0 0 24 24" width="100%" height="100%" aria-hidden="true" focusable="false">
      <path fill="#FF0000" d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814z" />
      <path fill="#FFFFFF" d="M9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  `;
}

function resolveCursorMode(target: EventTarget | null): CursorMode {
  if (!(target instanceof Element)) return "default";

  // Preserve native cursor for form text controls
  if (target.closest("input, textarea, select, [contenteditable='true']")) {
    return "hidden";
  }

  const explicit = target.closest("[data-cursor]")?.getAttribute("data-cursor");
  if (explicit === "video") return "video";
  if (explicit === "project") return "project";
  if (explicit === "button") return "button";
  if (explicit === "link") return "link";
  if (explicit === "hidden") return "hidden";

  // Video elements and video play controls
  if (
    target.closest("video") ||
    target.closest("[aria-label^='Play ' i], [aria-label*='video preview' i]")
  ) {
    return "video";
  }

  // Portfolio / Case study cards & links
  if (
    target.closest("a[href^='/case-studies/']") ||
    target.closest("article[data-case-study]")
  ) {
    return "project";
  }

  // Interactive buttons and pill CTAs
  const buttonEl = target.closest("button, [role='button'], input[type='submit']");
  if (buttonEl) return "button";

  // Normal links
  const linkEl = target.closest("a[href]");
  if (linkEl) {
    const className = typeof linkEl.className === "string" ? linkEl.className : "";
    if (className.includes("rounded-full") && className.includes("px-")) {
      return "button";
    }
    return "link";
  }

  return "default";
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

export function SocialVibeCursor() {
  const layerRef = useRef<HTMLDivElement>(null);
  const trailRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const layer = layerRef.current;
    const trail = trailRef.current;
    const dot = dotRef.current;
    const ring = ringRef.current;
    const label = labelRef.current;

    if (!layer || !trail || !dot || !ring || !label) return;

    const pointerQuery = window.matchMedia("(pointer: fine)");
    const hoverQuery = window.matchMedia("(hover: hover)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    let enabled = false;
    let visible = false;
    let pressed = false;
    let mode: CursorMode = "default";

    let targetX = -100;
    let targetY = -100;
    let dotX = -100;
    let dotY = -100;
    let ringX = -100;
    let ringY = -100;

    let lastSpawnX = -100;
    let lastSpawnY = -100;
    let lastSpawnTime = 0;
    let lastBrand: SocialBrand | null = null;
    let uidCounter = 0;

    let rafId: number | null = null;
    let lastFrameTime = 0;
    const particles: Particle[] = [];

    const clearParticles = () => {
      while (particles.length > 0) {
        const p = particles.pop();
        p?.el.remove();
      }
    };

    const updateCursorVisuals = (currentMode: CursorMode, isPressed: boolean) => {
      const showCursor = visible && currentMode !== "hidden";
      const isPill = currentMode === "project" || currentMode === "video";

      dot.style.opacity = showCursor && !isPill ? "1" : "0";
      ring.style.opacity = showCursor
        ? currentMode === "default"
          ? "0.52"
          : "1"
        : "0";

      if (currentMode === "project") {
        ring.style.width = "118px";
        ring.style.height = "34px";
        ring.style.borderRadius = "9999px";
        ring.style.borderColor = "rgba(238, 222, 197, 0.7)";
        ring.style.backgroundColor = "rgba(73, 4, 4, 0.94)";
        ring.style.boxShadow = "0 10px 26px rgba(0, 0, 0, 0.45)";
        label.textContent = "VIEW PROJECT";
        label.style.color = "#EEDEC5";
        label.style.opacity = "1";
      } else if (currentMode === "video") {
        ring.style.width = "76px";
        ring.style.height = "34px";
        ring.style.borderRadius = "9999px";
        ring.style.borderColor = "rgba(238, 222, 197, 0.85)";
        ring.style.backgroundColor = "rgba(73, 4, 4, 0.96)";
        ring.style.boxShadow = "0 10px 26px rgba(73, 4, 4, 0.45)";
        label.textContent = "PLAY";
        label.style.color = "#EEDEC5";
        label.style.opacity = "1";
      } else if (currentMode === "button") {
        ring.style.width = "52px";
        ring.style.height = "52px";
        ring.style.borderRadius = "9999px";
        ring.style.borderColor = "rgba(238, 222, 197, 0.8)";
        ring.style.backgroundColor = "rgba(73, 4, 4, 0.25)";
        ring.style.boxShadow = "0 0 0 1px rgba(238, 222, 197, 0.14)";
        label.style.opacity = "0";
      } else if (currentMode === "link") {
        ring.style.width = "42px";
        ring.style.height = "42px";
        ring.style.borderRadius = "9999px";
        ring.style.borderColor = "rgba(238, 222, 197, 0.65)";
        ring.style.backgroundColor = "rgba(73, 4, 4, 0.15)";
        ring.style.boxShadow = "none";
        label.style.opacity = "0";
      } else {
        ring.style.width = "30px";
        ring.style.height = "30px";
        ring.style.borderRadius = "9999px";
        ring.style.borderColor = "rgba(238, 222, 197, 0.55)";
        ring.style.backgroundColor = "transparent";
        ring.style.boxShadow = "none";
        label.style.opacity = "0";
      }

      if (isPressed && currentMode !== "hidden") {
        dot.dataset.pressed = "true";
        ring.dataset.pressed = "true";
      } else {
        dot.dataset.pressed = "false";
        ring.dataset.pressed = "false";
      }
    };

    const pickBrand = (): SocialBrand => {
      const pool = lastBrand ? BRANDS.filter((b) => b !== lastBrand) : BRANDS;
      const chosen = pool[Math.floor(Math.random() * pool.length)];
      lastBrand = chosen;
      return chosen;
    };

    const spawnParticle = (x: number, y: number, moveDx: number, moveDy: number) => {
      if (particles.length >= MAX_PARTICLES) {
        const oldest = particles.shift();
        oldest?.el.remove();
      }

      const brand = pickBrand();
      const size = 16 + Math.random() * 6; // 16–22px
      const el = document.createElement("span");
      el.className = "vcm-social-particle";
      el.style.width = `${size}px`;
      el.style.height = `${size}px`;
      el.innerHTML = createSocialIconMarkup(brand, ++uidCounter);

      const spreadAngle = Math.random() * Math.PI * 2;
      const driftSpeed = 14 + Math.random() * 22;
      const trailBiasX = -Math.max(-18, Math.min(18, moveDx * 0.25));
      const trailBiasY = -Math.max(-18, Math.min(18, moveDy * 0.25));

      const particle: Particle = {
        el,
        x: x + (Math.random() - 0.5) * 14,
        y: y + (Math.random() - 0.5) * 14,
        vx: Math.cos(spreadAngle) * driftSpeed + trailBiasX,
        vy: Math.sin(spreadAngle) * driftSpeed - 22 + trailBiasY, // gentle upward float
        rotation: (Math.random() - 0.5) * 28,
        rotationSpeed: (Math.random() - 0.5) * 44,
        size,
        age: 0,
        life: 860 + Math.random() * 280,
      };

      el.style.opacity = "0";
      el.style.transform = `translate3d(${particle.x}px, ${particle.y}px, 0) translate(-50%, -50%) rotate(${particle.rotation}deg) scale(0.45)`;

      trail.appendChild(el);
      particles.push(particle);
    };

    const tick = (now: number) => {
      if (!lastFrameTime) lastFrameTime = now;
      const dt = Math.min(48, now - lastFrameTime);
      lastFrameTime = now;

      // Smooth cursor following
      const dotLerp = 1 - Math.pow(1 - 0.42, dt / 16.67);
      const ringLerp = 1 - Math.pow(1 - 0.16, dt / 16.67);

      dotX += (targetX - dotX) * dotLerp;
      dotY += (targetY - dotY) * dotLerp;
      ringX += (targetX - ringX) * ringLerp;
      ringY += (targetY - ringY) * ringLerp;

      const dotScale = pressed ? 0.72 : 1;
      const ringScale = pressed ? 0.88 : 1;

      dot.style.transform = `translate3d(${dotX}px, ${dotY}px, 0) translate(-50%, -50%) scale(${dotScale})`;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${ringScale})`;

      // Update active social icon particles
      const dtSec = dt / 1000;
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.age += dt;
        const progress = p.age / p.life;

        if (progress >= 1) {
          p.el.remove();
          particles.splice(i, 1);
          continue;
        }

        // Gentle damping for refined editorial float
        p.vx *= 0.982;
        p.vy *= 0.982;
        p.x += p.vx * dtSec;
        p.y += p.vy * dtSec;
        p.rotation += p.rotationSpeed * dtSec;

        let scale: number;
        let opacity: number;

        if (progress < 0.18) {
          // Subtle scale-up pop-in
          const t = easeOutCubic(progress / 0.18);
          scale = 0.45 + t * 0.6;
          opacity = t * 0.92;
        } else {
          // Gradual shrink & smooth fade-out
          const t = (progress - 0.18) / 0.82;
          const eased = easeOutCubic(t);
          scale = 1.05 - eased * 0.48;
          opacity = (1 - t * t) * 0.92;
        }

        p.el.style.opacity = opacity.toFixed(3);
        p.el.style.transform = `translate3d(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px, 0) translate(-50%, -50%) rotate(${p.rotation.toFixed(1)}deg) scale(${scale.toFixed(3)})`;
      }

      const settled =
        Math.abs(targetX - dotX) < 0.15 &&
        Math.abs(targetY - dotY) < 0.15 &&
        Math.abs(targetX - ringX) < 0.15 &&
        Math.abs(targetY - ringY) < 0.15;

      if (!settled || particles.length > 0) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = null;
        lastFrameTime = 0;
      }
    };

    const ensureLoop = () => {
      if (rafId === null && enabled) {
        lastFrameTime = 0;
        rafId = requestAnimationFrame(tick);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!enabled || e.pointerType === "touch") return;

      const wasHidden = !visible;
      targetX = e.clientX;
      targetY = e.clientY;
      visible = true;

      if (wasHidden) {
        dotX = targetX;
        dotY = targetY;
        ringX = targetX;
        ringY = targetY;
        lastSpawnX = targetX;
        lastSpawnY = targetY;
      }

      const nextMode = resolveCursorMode(e.target);
      if (nextMode !== mode) {
        mode = nextMode;
      }
      updateCursorVisuals(mode, pressed);

      // Spawn social icon particles only while mouse moves outside text fields
      const dx = targetX - lastSpawnX;
      const dy = targetY - lastSpawnY;
      const dist = Math.hypot(dx, dy);
      const now = performance.now();

      if (
        mode !== "hidden" &&
        dist >= SPAWN_MIN_DISTANCE &&
        now - lastSpawnTime >= SPAWN_MIN_INTERVAL_MS
      ) {
        spawnParticle(targetX, targetY, dx, dy);
        lastSpawnX = targetX;
        lastSpawnY = targetY;
        lastSpawnTime = now;
      }

      ensureLoop();
    };

    const onPointerDown = (e: PointerEvent) => {
      if (!enabled || e.pointerType === "touch") return;
      pressed = true;
      updateCursorVisuals(mode, pressed);
      ensureLoop();
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!enabled || e.pointerType === "touch") return;
      pressed = false;
      updateCursorVisuals(mode, pressed);
      ensureLoop();
    };

    const onPointerLeave = () => {
      visible = false;
      pressed = false;
      updateCursorVisuals(mode, false);
    };

    const onWindowBlur = () => {
      visible = false;
      pressed = false;
      updateCursorVisuals(mode, false);
    };

    const enableCursor = () => {
      if (enabled) return;
      enabled = true;
      document.documentElement.classList.add("vcm-cursor-active");
      layer.style.display = "block";
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      window.addEventListener("pointerdown", onPointerDown, { passive: true });
      window.addEventListener("pointerup", onPointerUp, { passive: true });
      document.documentElement.addEventListener("pointerleave", onPointerLeave);
      window.addEventListener("blur", onWindowBlur);
    };

    const disableCursor = () => {
      if (!enabled) return;
      enabled = false;
      visible = false;
      pressed = false;
      document.documentElement.classList.remove("vcm-cursor-active");
      layer.style.display = "none";
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      document.documentElement.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("blur", onWindowBlur);
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      clearParticles();
      updateCursorVisuals("default", false);
    };

    const evaluateCapability = () => {
      const shouldEnable =
        pointerQuery.matches &&
        hoverQuery.matches &&
        !motionQuery.matches &&
        window.innerWidth >= 768;

      if (shouldEnable) {
        enableCursor();
      } else {
        disableCursor();
      }
    };

    evaluateCapability();
    pointerQuery.addEventListener("change", evaluateCapability);
    hoverQuery.addEventListener("change", evaluateCapability);
    motionQuery.addEventListener("change", evaluateCapability);
    window.addEventListener("resize", evaluateCapability, { passive: true });

    return () => {
      pointerQuery.removeEventListener("change", evaluateCapability);
      hoverQuery.removeEventListener("change", evaluateCapability);
      motionQuery.removeEventListener("change", evaluateCapability);
      window.removeEventListener("resize", evaluateCapability);
      disableCursor();
    };
  }, []);

  return (
    <div
      ref={layerRef}
      aria-hidden="true"
      style={{ display: "none" }}
      className="vcm-cursor-layer pointer-events-none fixed inset-0 z-[9999] overflow-hidden select-none"
    >
      <div ref={trailRef} className="pointer-events-none fixed inset-0 overflow-hidden" />
      <div
        ref={ringRef}
        className="vcm-cursor-ring pointer-events-none fixed top-0 left-0 flex items-center justify-center border border-[#EEDEC5]/55 opacity-0 will-change-transform"
      >
        <span
          ref={labelRef}
          className="font-mono text-[10px] font-semibold tracking-[0.14em] whitespace-nowrap opacity-0 transition-opacity duration-200"
        />
      </div>
      <div
        ref={dotRef}
        className="vcm-cursor-dot pointer-events-none fixed top-0 left-0 h-2.5 w-2.5 rounded-full border border-[#EEDEC5]/75 bg-[#490404] opacity-0 will-change-transform"
      />
    </div>
  );
}
