"use client";

import { useEffect, useRef, type ReactNode } from "react";
import Icon from "./Icons";

type LenisWindow = { __lenis?: { stop(): void; start(): void } };
const lenis = () => (window as unknown as LenisWindow).__lenis;

/** A panel that slides in from the side. While it is open the page stays still, focus moves in, Escape
    or a tap outside closes it, and focus returns to what opened it. `closeAt`: the width from which the
    drawer is not used, so a resized window is never left locked. */
export default function Drawer({ id, label, open, onClose, side = "right", closeAt, children }: { id: string; label: string; open: boolean; onClose: () => void; side?: "left" | "right"; closeAt: number; children: ReactNode }) {
  const closeBtn = useRef<HTMLButtonElement>(null);
  const close = useRef(onClose);
  useEffect(() => { close.current = onClose; });
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const prev = root.style.overflow;
    const opener = document.activeElement as HTMLElement | null;
    lenis()?.stop();
    root.style.overflow = "hidden";
    closeBtn.current?.focus({ preventScroll: true });
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") close.current(); };
    window.addEventListener("keydown", key);
    const mq = window.matchMedia(`(min-width: ${closeAt}px)`);
    const wide = () => { if (mq.matches) close.current(); };
    mq.addEventListener("change", wide);
    return () => {
      window.removeEventListener("keydown", key);
      mq.removeEventListener("change", wide);
      root.style.overflow = prev;
      lenis()?.start();
      opener?.focus({ preventScroll: true });
    };
  }, [open, closeAt]);
  // A link inside: unlock the page in the same tap, so an in-page link can scroll to its section.
  const pick = (e: React.MouseEvent) => {
    if (!(e.target as HTMLElement).closest("a")) return;
    document.documentElement.style.overflow = "";
    lenis()?.start();
    onClose();
  };
  return (
    <div id={id} role="dialog" aria-modal="true" aria-label={label} data-lenis-prevent className={`bf-drawer ${side === "left" ? "bf-drawer-left" : ""}`} data-open={open} aria-hidden={!open} inert={!open}>
      <button type="button" tabIndex={-1} aria-label={`Close ${label.toLowerCase()}`} className="bf-drawer-shade" onClick={onClose} />
      <div className="bf-drawer-panel" onClick={pick}>
        <div className="bf-drawer-head">
          <span className="bf-serif text-[20px] font-bold">{label}</span>
          <button ref={closeBtn} type="button" onClick={onClose} aria-label={`Close ${label.toLowerCase()}`} className="grid h-11 w-11 place-items-center rounded-lg hover:bg-[var(--mint)]"><Icon name="close" /></button>
        </div>
        {children}
      </div>
    </div>
  );
}
