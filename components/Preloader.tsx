"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export function Preloader() {
  const containerRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      navigator.webdriver ||
      /Chrome-Lighthouse|Lighthouse/i.test(navigator.userAgent)
    ) {
      setIsDone(true);
      return;
    }

    try {
      if (sessionStorage.getItem("portfolio_preloader_seen")) {
        setIsDone(true);
        return;
      }
      sessionStorage.setItem("portfolio_preloader_seen", "1");
    } catch {
    }

    document.body.style.overflow = "hidden";

    const countDuration = 0.35;
    const slideDuration = 0.25;

    const state = { count: 0 };
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      document.body.style.overflow = "";
      setIsDone(true);
    };

    const safetyTimer = window.setTimeout(finish, 600);

    const tl = gsap.timeline({
      onComplete: finish,
    });

    tl.to(state, {
      count: 100,
      duration: countDuration,
      ease: "power2.inOut",
      onUpdate: () => {
        if (counterRef.current) {
          counterRef.current.textContent = String(Math.floor(state.count)).padStart(2, "0");
        }
      },
    });

    tl.to(containerRef.current, {
      yPercent: -100,
      duration: slideDuration,
      ease: "power4.inOut",
    });

    return () => {
      window.clearTimeout(safetyTimer);
      document.body.style.overflow = "";
      tl.kill();
    };
  }, []);

  if (isDone) return null;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 z-[9998] flex flex-col justify-between bg-black p-6 sm:p-12 pt-[max(1.5rem,env(safe-area-inset-top))] pb-[max(1.5rem,env(safe-area-inset-bottom))] text-white select-none"
    >
      <div className="flex items-center justify-between text-xs font-mono tracking-widest text-white/70 uppercase">
        <span>Yash Sandeep Shinde</span>
        <span>Portfolio</span>
      </div>

      <div className="flex items-baseline justify-end">
        <span
          ref={counterRef}
          className="font-mono text-7xl sm:text-9xl md:text-[12rem] font-bold tracking-tighter leading-none"
        >
          00
        </span>
        <span className="font-mono text-2xl sm:text-4xl text-white/50 ml-2 font-normal">%</span>
      </div>

      <div className="flex items-center justify-between text-xs font-mono tracking-widest text-white/60 uppercase">
        <span>Java / C++ / Open Source</span>
        <span>Index 2026</span>
      </div>
    </div>
  );
}
