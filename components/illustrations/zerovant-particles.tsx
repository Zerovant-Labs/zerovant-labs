"use client";

import { useEffect, useRef } from "react";

type ParticleKind = "ring" | "slash" | "ambient";

interface Particle {
  hx: number;
  hy: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  phase: number;
  speed: number;
  tone: number;
  kind: ParticleKind;
}

function drawHexagonPath(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radius: number
) {
  ctx.beginPath();
  for (let i = 0; i < 6; i += 1) {
    const angle = -Math.PI / 2 + (i * Math.PI) / 3;
    const x = cx + Math.cos(angle) * radius;
    const y = cy + Math.sin(angle) * radius;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
}

/**
 * Samples deterministic particle coordinates from the exact geometry of
 * Zerovant's pointed-top hexagon frame and diagonal violet slash.
 */
function sampleZerovantPoints(logicalSize: number): Particle[] {
  const maskSize = 320;
  const cx = maskSize / 2;
  const cy = maskSize / 2;
  const geomScale = 1.15;

  const ringCanvas = document.createElement("canvas");
  ringCanvas.width = maskSize;
  ringCanvas.height = maskSize;
  const rCtx = ringCanvas.getContext("2d");

  const slashCanvas = document.createElement("canvas");
  slashCanvas.width = maskSize;
  slashCanvas.height = maskSize;
  const sCtx = slashCanvas.getContext("2d");

  if (!rCtx || !sCtx) return [];

  // Pointed-top regular hexagon ring (matches public/brand/zerovant-mark.png proportions)
  const rOut = maskSize * 0.332 * geomScale;
  const rIn = maskSize * 0.201 * geomScale;

  rCtx.clearRect(0, 0, maskSize, maskSize);
  rCtx.fillStyle = "#ffffff";
  drawHexagonPath(rCtx, cx, cy, rOut);
  rCtx.fill();

  rCtx.globalCompositeOperation = "destination-out";
  drawHexagonPath(rCtx, cx, cy, rIn);
  rCtx.fill();
  rCtx.globalCompositeOperation = "source-over";

  // Diagonal violet parallelogram slash from center-lower-left to upper-right bevel
  const slashCorners: Array<[number, number]> = [
    [0.124, -0.202],
    [0.254, -0.202],
    [0.024, 0.104],
    [-0.107, 0.104],
  ];

  sCtx.clearRect(0, 0, maskSize, maskSize);
  sCtx.fillStyle = "#ffffff";
  sCtx.beginPath();
  slashCorners.forEach(([nx, ny], idx) => {
    const px = cx + nx * maskSize * geomScale;
    const py = cy + ny * maskSize * geomScale;
    if (idx === 0) sCtx.moveTo(px, py);
    else sCtx.lineTo(px, py);
  });
  sCtx.closePath();
  sCtx.fill();

  const ringData = rCtx.getImageData(0, 0, maskSize, maskSize).data;
  const slashData = sCtx.getImageData(0, 0, maskSize, maskSize).data;

  const particles: Particle[] = [];
  const scale = logicalSize / maskSize;
  const step = 3;

  // Deterministic LCG PRNG for hydration consistency
  let seed = 0x5a30a41;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 0xffffffff;
  };

  for (let py = 0; py < maskSize; py += step) {
    for (let px = 0; px < maskSize; px += step) {
      const idx = (py * maskSize + px) * 4 + 3;
      const inSlash = slashData[idx] >= 120;
      const inRing = ringData[idx] >= 120;
      if (!inSlash && !inRing) continue;
      if (rand() > 0.78) continue;

      const hx = (px + (rand() - 0.5) * 1.4) * scale;
      const hy = (py + (rand() - 0.5) * 1.4) * scale;
      const angle = rand() * Math.PI * 2;
      const spread = (5 + rand() * 11) * (logicalSize / 320);

      particles.push({
        hx,
        hy,
        x: hx + Math.cos(angle) * spread,
        y: hy + Math.sin(angle) * spread,
        vx: 0,
        vy: 0,
        size: (1.05 + rand() * 1.1) * (logicalSize / 330),
        phase: rand() * Math.PI * 2,
        speed: 0.9 + rand() * 1.2,
        tone: rand(),
        kind: inSlash ? "slash" : "ring",
      });
    }
  }

  // Subtle orbital field particles surrounding the hexagonal emblem
  const half = logicalSize / 2;
  for (let i = 0; i < 64; i += 1) {
    const angle = rand() * Math.PI * 2;
    const dist = logicalSize * (0.37 + rand() * 0.11);
    const hx = half + Math.cos(angle) * dist;
    const hy = half + Math.sin(angle) * dist;
    particles.push({
      hx,
      hy,
      x: hx,
      y: hy,
      vx: 0,
      vy: 0,
      size: 0.85 + rand() * 1.05,
      phase: rand() * Math.PI * 2,
      speed: 0.45 + rand() * 0.65,
      tone: rand(),
      kind: "ambient",
    });
  }

  return particles;
}

export function ZerovantParticles({
  className = "",
}: {
  className?: string;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let logicalSize = Math.max(210, Math.min(340, wrap.clientWidth || 300));
    let dpr = Math.min(2, window.devicePixelRatio || 1);
    let particles = sampleZerovantPoints(logicalSize);
    let visible = true;
    let raf = 0;
    let lastTime = performance.now();

    const pointer = { x: -9999, y: -9999, active: false };

    const applySize = () => {
      const rect = wrap.getBoundingClientRect();
      const base = Math.min(rect.width || 300, rect.height || 300);
      const nextSize = Math.max(210, Math.min(340, Math.round(base)));
      const nextDpr = Math.min(2, window.devicePixelRatio || 1);
      if (Math.abs(nextSize - logicalSize) > 8 || nextDpr !== dpr) {
        logicalSize = nextSize;
        dpr = nextDpr;
        particles = sampleZerovantPoints(logicalSize);
      }
      canvas.width = Math.round(logicalSize * dpr);
      canvas.height = Math.round(logicalSize * dpr);
    };

    const drawFrame = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      const t = now * 0.001;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, logicalSize, logicalSize);

      const cx = logicalSize / 2;
      const cy = logicalSize / 2;

      // Soft radial violet aura behind the hexagon mark
      const bg = ctx.createRadialGradient(
        cx,
        cy,
        logicalSize * 0.04,
        cx,
        cy,
        logicalSize * 0.45
      );
      bg.addColorStop(0, "rgba(153, 102, 255, 0.2)");
      bg.addColorStop(0.55, "rgba(112, 69, 209, 0.07)");
      bg.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, logicalSize, logicalSize);

      // Slowly rotating dashed calibration ring
      ctx.save();
      ctx.translate(cx, cy);
      if (!reducedMotion) ctx.rotate(t * 0.055);
      ctx.strokeStyle = "rgba(184, 154, 255, 0.24)";
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 7]);
      ctx.beginPath();
      ctx.arc(0, 0, logicalSize * 0.43, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      const repulseRadius = logicalSize * 0.23;
      const repulseSq = repulseRadius * repulseRadius;

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        const amp = p.kind === "ambient" ? 5.2 : 1.1;
        const driftX = reducedMotion
          ? 0
          : Math.cos(t * p.speed + p.phase) * amp;
        const driftY = reducedMotion
          ? 0
          : Math.sin(t * (p.speed * 0.85) + p.phase) * amp;

        const targetX = p.hx + driftX;
        const targetY = p.hy + driftY;

        if (reducedMotion) {
          p.x = p.hx;
          p.y = p.hy;
        } else {
          p.vx += (targetX - p.x) * Math.min(1, dt * 16);
          p.vy += (targetY - p.y) * Math.min(1, dt * 16);

          if (pointer.active) {
            const dx = p.x - pointer.x;
            const dy = p.y - pointer.y;
            const distSq = dx * dx + dy * dy;
            if (distSq > 0.5 && distSq < repulseSq) {
              const dist = Math.sqrt(distSq);
              const force = ((repulseRadius - dist) / repulseRadius) * 280 * dt;
              p.vx += (dx / dist) * force;
              p.vy += (dy / dist) * force;
            }
          }

          p.vx *= 0.76;
          p.vy *= 0.76;
          p.x += p.vx;
          p.y += p.vy;
        }

        if (p.kind === "slash") {
          ctx.globalAlpha = 0.84 + 0.16 * Math.sin(t * p.speed + p.phase);
          ctx.fillStyle =
            p.tone < 0.55
              ? "#9966ff"
              : p.tone < 0.85
                ? "#b89aff"
                : "#d9c6ff";
        } else if (p.kind === "ring") {
          ctx.globalAlpha = 0.74 + 0.24 * Math.sin(t * p.speed + p.phase);
          ctx.fillStyle =
            p.tone < 0.65
              ? "#f5f3ef"
              : p.tone < 0.9
                ? "#d8d6df"
                : "#b89aff";
        } else {
          ctx.globalAlpha = 0.26 + 0.18 * Math.sin(t * p.speed + p.phase);
          ctx.fillStyle = p.tone < 0.35 ? "#b89aff" : "#9d9ba8";
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const loop = (now: number) => {
      raf = 0;
      if (!visible || document.hidden || reducedMotion) return;
      drawFrame(now);
      raf = requestAnimationFrame(loop);
    };

    const startLoop = () => {
      if (reducedMotion) {
        drawFrame(performance.now());
        return;
      }
      if (!raf && visible && !document.hidden) {
        lastTime = performance.now();
        raf = requestAnimationFrame(loop);
      }
    };

    applySize();
    drawFrame(performance.now());
    startLoop();

    const ro = new ResizeObserver(() => {
      applySize();
      drawFrame(performance.now());
    });
    ro.observe(wrap);

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries.some((e) => e.isIntersecting);
        if (visible) startLoop();
        else if (raf) {
          cancelAnimationFrame(raf);
          raf = 0;
        }
      },
      { threshold: 0.05 }
    );
    io.observe(wrap);

    const onVisibility = () => {
      if (!document.hidden && visible) startLoop();
    };
    document.addEventListener("visibilitychange", onVisibility);

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / Math.max(1, rect.width)) * logicalSize;
      pointer.y = ((e.clientY - rect.top) / Math.max(1, rect.height)) * logicalSize;
      pointer.active = true;
    };
    const onLeave = () => {
      pointer.active = false;
    };

    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerleave", onLeave);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      className={`relative flex items-center justify-center ${className}`}
    >
      <canvas
        ref={canvasRef}
        role="img"
        aria-label="Interactive Zerovant Labs hexagon particle emblem"
        className="aspect-square h-full w-auto max-h-[340px] max-w-[340px] cursor-crosshair touch-none"
      />
    </div>
  );
}
