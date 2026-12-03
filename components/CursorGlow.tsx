'use client';

import { useEffect, useRef, useState } from 'react';

const SIZE = 420;
const LERP = 0.1;

/**
 * A very faint radial glow that eases toward the pointer.
 * Sits above the dot pattern (.noise-overlay) and below page content (z-10).
 * Position is driven by refs + requestAnimationFrame; no state updates on mouse move.
 */
export default function CursorGlow() {
  const glowRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  // Decide once on mount: skip entirely on touch / no-hover devices.
  useEffect(() => {
    setEnabled(!window.matchMedia('(hover: none)').matches);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const el = glowRef.current;
    if (!el) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    let visible = false;
    let frame = 0;

    const apply = () => {
      el.style.transform = `translate3d(${current.x - SIZE / 2}px, ${current.y - SIZE / 2}px, 0)`;
    };

    const tick = () => {
      current.x += (target.x - current.x) * LERP;
      current.y += (target.y - current.y) * LERP;
      apply();
      if (Math.abs(target.x - current.x) > 0.1 || Math.abs(target.y - current.y) > 0.1) {
        frame = requestAnimationFrame(tick);
      } else {
        frame = 0;
      }
    };

    const onMove = (e: MouseEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;

      if (!visible) {
        // Start at the pointer instead of gliding in from the last position.
        current.x = target.x;
        current.y = target.y;
        apply();
        el.style.opacity = '1';
        visible = true;
      }

      if (reduceMotion) {
        current.x = target.x;
        current.y = target.y;
        apply();
      } else if (!frame) {
        frame = requestAnimationFrame(tick);
      }
    };

    const onLeave = () => {
      el.style.opacity = '0';
      visible = false;
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.documentElement.addEventListener('mouseleave', onLeave);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.documentElement.removeEventListener('mouseleave', onLeave);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: SIZE,
        height: SIZE,
        pointerEvents: 'none',
        zIndex: 0,
        opacity: 0,
        transition: 'opacity 400ms ease',
        background: 'radial-gradient(circle, rgba(255,255,255,0.06) 0%, transparent 65%)',
        willChange: 'transform, opacity',
      }}
    />
  );
}
