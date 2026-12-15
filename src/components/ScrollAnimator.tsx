"use client";

import { useEffect } from "react";

export function ScrollAnimator() {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("reveal-ready");

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const revealElements = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]")
    );

    const revealVisibleNow = () => {
      const triggerY = window.innerHeight * 0.94;
      for (const el of revealElements) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerY) {
          el.classList.add("is-visible");
        }
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    for (const el of revealElements) {
      observer.observe(el);
    }

    revealVisibleNow();

    if (prefersReducedMotion) {
      for (const el of revealElements) {
        el.classList.add("is-visible");
      }
      return () => observer.disconnect();
    }

    const parallaxFrames = Array.from(
      document.querySelectorAll<HTMLElement>("[data-parallax]")
    );

    let currentY = window.scrollY;
    let targetY = window.scrollY;
    let isWheelActive = false;
    let rafId = 0;

    const getMaxScroll = () =>
      Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

    const updateContinuousVisuals = (scrollY: number) => {
      const maxScroll = getMaxScroll();
      const progress =
        maxScroll > 0 ? Math.min(1, Math.max(0, scrollY / maxScroll)) : 0;

      root.style.setProperty("--scroll-progress", progress.toFixed(4));
      root.style.setProperty(
        "--hero-parallax",
        `${Math.min(scrollY * 0.28, 280).toFixed(2)}px`
      );
      root.style.setProperty(
        "--hero-fade",
        `${Math.max(0.25, 1 - scrollY / (window.innerHeight * 1.15)).toFixed(3)}`
      );

      root.classList.toggle("is-scrolled", scrollY > 36);

      const vh = window.innerHeight || 1;
      for (const frame of parallaxFrames) {
        const rect = frame.getBoundingClientRect();
        if (rect.bottom >= -120 && rect.top <= vh + 120) {
          const centerOffset =
            (rect.top + rect.height * 0.5 - vh * 0.5) / (vh * 0.75);
          const clamped = Math.max(-1, Math.min(1, centerOffset));
          frame.style.setProperty(
            "--img-parallax",
            `${(clamped * -22).toFixed(2)}px`
          );
        }
      }
    };

    const tick = () => {
      if (isWheelActive) {
        const diff = targetY - currentY;
        if (Math.abs(diff) > 0.35) {
          currentY += diff * 0.1;
          window.scrollTo({ top: currentY, behavior: "instant" as ScrollBehavior });
        } else {
          currentY = targetY;
          window.scrollTo({ top: currentY, behavior: "instant" as ScrollBehavior });
          isWheelActive = false;
          root.classList.remove("is-smooth-wheeling");
        }
      } else {
        currentY += (window.scrollY - currentY) * 0.16;
        if (Math.abs(window.scrollY - currentY) < 0.25) {
          currentY = window.scrollY;
        }
        targetY = window.scrollY;
      }

      updateContinuousVisuals(currentY);
      rafId = window.requestAnimationFrame(tick);
    };

    const canScrollInsideTarget = (target: EventTarget | null, deltaY: number) => {
      let node = target instanceof HTMLElement ? target : null;
      while (node && node !== document.body) {
        const style = window.getComputedStyle(node);
        const overflowY = style.overflowY;
        const isScrollable =
          (overflowY === "auto" || overflowY === "scroll") &&
          node.scrollHeight > node.clientHeight + 2;

        if (isScrollable) {
          const atTop = node.scrollTop <= 0 && deltaY < 0;
          const atBottom =
            node.scrollTop + node.clientHeight >= node.scrollHeight - 1 &&
            deltaY > 0;
          if (!atTop && !atBottom) {
            return true;
          }
        }
        node = node.parentElement;
      }
      return false;
    };

    const handleWheel = (event: WheelEvent) => {
      if (
        event.ctrlKey ||
        event.metaKey ||
        Math.abs(event.deltaX) > Math.abs(event.deltaY)
      ) {
        return;
      }

      if (canScrollInsideTarget(event.target, event.deltaY)) {
        return;
      }

      event.preventDefault();

      if (!isWheelActive) {
        currentY = window.scrollY;
        targetY = window.scrollY;
      }

      const multiplier =
        event.deltaMode === 1 ? 36 : event.deltaMode === 2 ? window.innerHeight : 1;
      targetY = Math.max(
        0,
        Math.min(getMaxScroll(), targetY + event.deltaY * multiplier)
      );

      isWheelActive = true;
      root.classList.add("is-smooth-wheeling");
    };

    const handleNativeScroll = () => {
      if (!isWheelActive) {
        targetY = window.scrollY;
      }
    };

    const handlePointerOrKeyInterrupt = () => {
      if (isWheelActive) {
        isWheelActive = false;
        root.classList.remove("is-smooth-wheeling");
        currentY = window.scrollY;
        targetY = window.scrollY;
      }
    };

    updateContinuousVisuals(window.scrollY);
    rafId = window.requestAnimationFrame(tick);

    window.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("scroll", handleNativeScroll, { passive: true });
    window.addEventListener("touchstart", handlePointerOrKeyInterrupt, {
      passive: true,
    });
    window.addEventListener("mousedown", handlePointerOrKeyInterrupt, {
      passive: true,
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
      root.classList.remove("is-smooth-wheeling");
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("scroll", handleNativeScroll);
      window.removeEventListener("touchstart", handlePointerOrKeyInterrupt);
      window.removeEventListener("mousedown", handlePointerOrKeyInterrupt);
    };
  }, []);

  return null;
}
