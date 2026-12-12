"use client";
import { useEffect, useRef } from "react";
function readColor(name, fallback) {
  const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  const m = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(v);
  if (!m) return fallback;
  let h = m[1];
  if (h.length === 3)
    h = h
      .split("")
      .map((c) => c + c)
      .join("");
  return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
}
// Spring that is deliberately under-damped, so dots wobble like jelly.
const STIFFNESS = 95;
const DAMPING = 6.5;
const MAX_OFFSET = 46;
const MAX_SPEED = 1500;
const WAVE_SPEED = 520;
const WAVE_WIDTH = 80;
/**
 * Canvas dot grid. The pointer flicks and drags dots like jelly, and a click sends a shockwave.
 * Listens on its parent element so content layered above it does not block interaction.
 */
export function DotGrid({ gap = 22, baseRadius = 0.9, influence = 110, className = "" }) {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    const host = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !host || !ctx) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let cols = 0;
    let rows = 0;
    let rx = new Float32Array(0); // rest positions
    let ry = new Float32Array(0);
    let ox = new Float32Array(0); // offsets
    let oy = new Float32Array(0);
    let vx = new Float32Array(0); // velocities
    let vy = new Float32Array(0);
    let base = [38, 37, 29];
    let accent = [255, 66, 0];
    const waves = [];
    let raf = 0;
    let running = false;
    let last = 0;
    let lastPx = 0;
    let lastPy = 0;
    let lastPt = 0;
    const refreshColors = () => {
      base = readColor("--foreground", base);
      accent = readColor("--accent", accent);
    };
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const n = cols * rows;
      for (let i = 0; i < n; i++) {
        const dx = ox[i];
        const dy = oy[i];
        const t = Math.min(1, Math.hypot(dx, dy) / 22);
        const r = Math.round(base[0] + (accent[0] - base[0]) * t);
        const g = Math.round(base[1] + (accent[1] - base[1]) * t);
        const b = Math.round(base[2] + (accent[2] - base[2]) * t);
        ctx.fillStyle = `rgba(${r},${g},${b},${(0.3 + t * 0.7).toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(rx[i] + dx, ry[i] + dy, baseRadius + t * 1.1, 0, Math.PI * 2);
        ctx.fill();
      }
    };
    const step = (dt) => {
      const n = cols * rows;
      const now = performance.now() / 1000;
      // shockwaves: a ring that expands and shoves dots outward as it passes
      for (let k = waves.length - 1; k >= 0; k--) {
        const wave = waves[k];
        const radius = (now - wave.t) * WAVE_SPEED;
        if (radius > Math.max(w, h) + WAVE_WIDTH) {
          waves.splice(k, 1);
          continue;
        }
        const falloff = Math.exp(-radius / 700);
        for (let i = 0; i < n; i++) {
          const dx = rx[i] - wave.x;
          const dy = ry[i] - wave.y;
          const d = Math.hypot(dx, dy);
          const diff = Math.abs(d - radius);
          if (diff >= WAVE_WIDTH || d < 0.001) continue;
          const push = 2200 * (1 - diff / WAVE_WIDTH) * falloff * dt;
          vx[i] += (dx / d) * push;
          vy[i] += (dy / d) * push;
        }
      }
      let energy = 0;
      for (let i = 0; i < n; i++) {
        vx[i] += (-STIFFNESS * ox[i] - DAMPING * vx[i]) * dt;
        vy[i] += (-STIFFNESS * oy[i] - DAMPING * vy[i]) * dt;
        ox[i] = Math.max(-MAX_OFFSET, Math.min(MAX_OFFSET, ox[i] + vx[i] * dt));
        oy[i] = Math.max(-MAX_OFFSET, Math.min(MAX_OFFSET, oy[i] + vy[i] * dt));
        energy += Math.abs(ox[i]) + Math.abs(oy[i]) + (Math.abs(vx[i]) + Math.abs(vy[i])) * 0.05;
      }
      return waves.length > 0 || energy > 2;
    };
    const tick = (now) => {
      const dt = Math.min(0.033, (now - last) / 1000);
      last = now;
      const active = step(dt);
      draw();
      if (active) {
        raf = requestAnimationFrame(tick);
      } else {
        running = false;
      }
    };
    const start = () => {
      if (running || reduceMotion) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };
    const resize = () => {
      const rect = host.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.floor(w / gap) + 1;
      rows = Math.floor(h / gap) + 1;
      const n = cols * rows;
      rx = new Float32Array(n);
      ry = new Float32Array(n);
      ox = new Float32Array(n);
      oy = new Float32Array(n);
      vx = new Float32Array(n);
      vy = new Float32Array(n);
      const startX = (w - (cols - 1) * gap) / 2;
      const startY = (h - (rows - 1) * gap) / 2;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          rx[r * cols + c] = startX + c * gap;
          ry[r * cols + c] = startY + r * gap;
        }
      }
      refreshColors();
      draw();
    };
    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const t = e.timeStamp;
      let pvx = 0;
      let pvy = 0;
      if (lastPt && t - lastPt > 1) {
        const dtp = (t - lastPt) / 1000;
        pvx = (x - lastPx) / dtp;
        pvy = (y - lastPy) / dtp;
      }
      lastPx = x;
      lastPy = y;
      lastPt = t;
      const n = cols * rows;
      for (let i = 0; i < n; i++) {
        const dx = rx[i] + ox[i] - x;
        const dy = ry[i] + oy[i] - y;
        const d2 = dx * dx + dy * dy;
        if (d2 >= influence * influence) continue;
        const d = Math.sqrt(d2) || 1;
        const f = (1 - d / influence) ** 2;
        // flick along the pointer's motion, plus a soft push away from it
        const nx = vx[i] + (pvx * 0.09 + (dx / d) * 36) * f;
        const ny = vy[i] + (pvy * 0.09 + (dy / d) * 36) * f;
        vx[i] = Math.max(-MAX_SPEED, Math.min(MAX_SPEED, nx));
        vy[i] = Math.max(-MAX_SPEED, Math.min(MAX_SPEED, ny));
      }
      start();
    };
    const onLeave = () => {
      lastPt = 0;
    };
    const onDown = (e) => {
      const rect = canvas.getBoundingClientRect();
      waves.push({ x: e.clientX - rect.left, y: e.clientY - rect.top, t: performance.now() / 1000 });
      start();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(host);
    // keep colors in sync when the theme toggles
    const mo = new MutationObserver(() => {
      refreshColors();
      draw();
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    if (!reduceMotion) {
      host.addEventListener("pointermove", onMove);
      host.addEventListener("pointerleave", onLeave);
      host.addEventListener("pointerdown", onDown);
    }
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      mo.disconnect();
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
      host.removeEventListener("pointerdown", onDown);
    };
  }, [gap, baseRadius, influence]);
  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      // dimmer behind the headline so text stays readable, full strength at the edges
      style={{
        WebkitMaskImage: "radial-gradient(ellipse 46% 42% at 50% 50%, rgba(0,0,0,0.3), #000 100%)",
        maskImage: "radial-gradient(ellipse 46% 42% at 50% 50%, rgba(0,0,0,0.3), #000 100%)",
      }}
    />
  );
}
