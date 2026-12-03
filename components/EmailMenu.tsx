'use client';

import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

interface EmailMenuProps {
  email: string;
  children: React.ReactNode;
  /** Classes for the trigger button. */
  className?: string;
  /** Open below the trigger (default) or above it. */
  placement?: 'down' | 'up';
  title?: string;
}

const GAP = 6;
const COPIED_MS = 1500;

/**
 * A trigger that opens a small menu of ways to email: mail app, Gmail, Outlook, or copy.
 * The menu renders in a portal with fixed positioning so parent stacking contexts
 * (e.g. animated sections) can't paint over it.
 */
export default function EmailMenu({ email, children, className, placement = 'down', title }: EmailMenuProps) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [pos, setPos] = useState<{ left: number; top?: number; bottom?: number } | null>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const menuId = useId();

  const items = [
    { label: 'Open mail app', href: `mailto:${email}`, external: false },
    { label: 'Open Gmail', href: `https://mail.google.com/mail/?view=cm&to=${encodeURIComponent(email)}`, external: true },
    { label: 'Open Outlook', href: `https://outlook.live.com/mail/0/deeplink/compose?to=${encodeURIComponent(email)}`, external: true },
  ];

  const close = useCallback((returnFocus = false) => {
    // Keep keyboard users in place: if focus was inside the menu, send it back to the trigger.
    if (menuRef.current?.contains(document.activeElement)) returnFocus = true;
    setOpen(false);
    setPos(null);
    setCopied(false);
    if (copyTimer.current) {
      clearTimeout(copyTimer.current);
      copyTimer.current = null;
    }
    if (returnFocus) triggerRef.current?.focus();
  }, []);

  const updatePosition = useCallback(() => {
    const t = triggerRef.current;
    if (!t) return;
    const r = t.getBoundingClientRect();
    setPos(
      placement === 'up'
        ? { left: r.left, bottom: window.innerHeight - r.top + GAP }
        : { left: r.left, top: r.bottom + GAP }
    );
  }, [placement]);

  const menuItems = () =>
    Array.from(menuRef.current?.querySelectorAll<HTMLElement>('[role="menuitem"]') ?? []);

  // Position before paint, then focus the first item and fade in.
  useLayoutEffect(() => {
    if (!open) return;
    updatePosition();
  }, [open, updatePosition]);

  // The menu only mounts once its position is known, so wait for that before focusing.
  const ready = open && pos !== null;
  useEffect(() => {
    if (!ready || !menuRef.current) return;
    menuItems()[0]?.focus();
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      menuRef.current.animate(
        [
          { opacity: 0, transform: `translateY(${placement === 'up' ? 4 : -4}px)` },
          { opacity: 1, transform: 'translateY(0)' },
        ],
        { duration: 140, easing: 'ease-out' }
      );
    }
  }, [ready, placement]);

  // Outside click, Escape, and keeping the menu attached on scroll/resize.
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as Node;
      if (menuRef.current?.contains(target) || triggerRef.current?.contains(target)) return;
      close();
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        close(true);
      }
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    window.addEventListener('scroll', updatePosition, { passive: true });
    window.addEventListener('resize', updatePosition);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('scroll', updatePosition);
      window.removeEventListener('resize', updatePosition);
    };
  }, [open, close, updatePosition]);

  useEffect(() => () => {
    if (copyTimer.current) clearTimeout(copyTimer.current);
  }, []);

  const onMenuKeyDown = (e: React.KeyboardEvent) => {
    const list = menuItems();
    const i = list.indexOf(document.activeElement as HTMLElement);
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      list[(i + 1) % list.length]?.focus();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      list[(i - 1 + list.length) % list.length]?.focus();
    } else if (e.key === 'Home') {
      e.preventDefault();
      list[0]?.focus();
    } else if (e.key === 'End') {
      e.preventDefault();
      list[list.length - 1]?.focus();
    } else if (e.key === 'Tab') {
      close();
    }
  };

  const onTriggerKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      setOpen(true);
    }
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      // Fallback for browsers/contexts without the async clipboard API.
      const ta = document.createElement('textarea');
      ta.value = email;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopied(true);
    // Show "Copied" for 1.5s, then close.
    copyTimer.current = setTimeout(() => close(), COPIED_MS);
  };

  const itemClass =
    'block w-full text-left px-3 py-2 rounded-[0.45rem] text-zinc-300 hover:bg-white/5 hover:text-white focus:bg-white/5 focus:text-white focus:outline-none transition-colors cursor-pointer';

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        title={title}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        onClick={() => (open ? close() : setOpen(true))}
        onKeyDown={onTriggerKeyDown}
        className={className}
      >
        {children}
      </button>
      {open &&
        pos &&
        createPortal(
          <div
            ref={menuRef}
            id={menuId}
            role="menu"
            aria-label={`Email ${email}`}
            onKeyDown={onMenuKeyDown}
            className="fixed z-50 min-w-[12rem] p-1 bg-zinc-900 border border-white/10 rounded-[0.65rem] text-sm font-light shadow-lg shadow-black/40"
            style={{ left: pos.left, top: pos.top, bottom: pos.bottom }}
          >
            {items.map((item) => (
              <a
                key={item.label}
                role="menuitem"
                tabIndex={-1}
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noopener noreferrer' : undefined}
                onClick={() => close()}
                className={itemClass}
              >
                {item.label}
              </a>
            ))}
            <button type="button" role="menuitem" tabIndex={-1} onClick={copy} className={itemClass}>
              <span aria-live="polite">{copied ? 'Copied' : 'Copy email address'}</span>
            </button>
          </div>,
          document.body
        )}
    </>
  );
}
