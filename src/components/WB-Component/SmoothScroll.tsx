"use client";

import { useEffect } from "react";

function canScrollVertically(el: HTMLElement | null, deltaY: number): boolean {
  let node: HTMLElement | null = el;
  while (node && node !== document.body && node !== document.documentElement) {
    const style = window.getComputedStyle(node);
    const overflowY = style.overflowY;
    if (
      (overflowY === "auto" || overflowY === "scroll") &&
      node.scrollHeight > node.clientHeight
    ) {
      if (deltaY > 0 && node.scrollTop + node.clientHeight < node.scrollHeight - 1) {
        return true;
      }
      if (deltaY < 0 && node.scrollTop > 1) {
        return true;
      }
    }
    node = node.parentElement;
  }
  return false;
}

export default function SmoothScroll() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const WHEEL_SPEED = 0.52;
    const DAMPING = 2.2;

    let currentY = window.scrollY;
    let targetY = window.scrollY;
    let rafId: number | null = null;
    let lastTime = 0;
    let isAnimating = false;

    const getMaxScroll = () =>
      Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      const diff = targetY - currentY;
      if (Math.abs(diff) < 0.25) {
        window.scrollTo({ top: targetY, behavior: "instant" });
        currentY = targetY;
        isAnimating = false;
        rafId = null;
        return;
      }

      const factor = 1 - Math.exp(-DAMPING * dt);
      currentY += diff * factor;
      window.scrollTo({ top: currentY, behavior: "instant" });
      rafId = window.requestAnimationFrame(tick);
    };

    const cancelAnimation = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      isAnimating = false;
      currentY = window.scrollY;
      targetY = window.scrollY;
    };

    const startAnimation = () => {
      if (!isAnimating) {
        isAnimating = true;
        currentY = window.scrollY;
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      const keys = ["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End"];
      if (keys.includes(e.key)) {
        cancelAnimation();
      }
    };

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.defaultPrevented) return;
      if (document.body.style.overflow === "hidden") return;
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      if (canScrollVertically(e.target as HTMLElement | null, e.deltaY)) return;

      e.preventDefault();

      const lineScale = e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? window.innerHeight : 1;
      const delta = e.deltaY * lineScale * WHEEL_SPEED;
      targetY = Math.min(getMaxScroll(), Math.max(0, targetY + delta));
      startAnimation();
    };

    const onScroll = () => {
      if (!isAnimating) {
        currentY = window.scrollY;
        targetY = window.scrollY;
      }
    };

    const onAnchorClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement | null)?.closest("a[href^='#']") as
        | HTMLAnchorElement
        | null;
      if (!anchor) return;
      const hash = anchor.getAttribute("href");
      if (!hash || hash === "#") return;
      const targetEl = document.getElementById(hash.slice(1));
      if (!targetEl) return;

      e.preventDefault();
      const top =
        targetEl.getBoundingClientRect().top + window.scrollY;
      targetY = Math.min(getMaxScroll(), Math.max(0, top));
      startAnimation();
    };

    const onResize = () => {
      targetY = Math.min(getMaxScroll(), targetY);
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("keydown", onKeyDown, { passive: true });
    document.addEventListener("click", onAnchorClick);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("click", onAnchorClick);
    };
  }, []);

  return null;
}
