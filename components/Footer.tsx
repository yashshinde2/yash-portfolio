"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ArrowUp, FileText, Mail } from "lucide-react";
import { portfolioData } from "@/lib/portfolio-data";
import { AnimatePresence, motion } from "framer-motion";

function GithubIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

function LinkedinIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
    </svg>
  );
}

export function Footer() {
  const { social } = portfolioData;
  const [timeChars, setTimeChars] = useState<string[]>([]);
  const btnRef = useRef<HTMLButtonElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const marqueeWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const formatted = new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      }).format(now);
      setTimeChars(`${formatted} IST`.split(""));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const wrap = marqueeWrapRef.current;
    const track = trackRef.current;
    if (!wrap || !track) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      track.style.animationPlayState = "paused";
      return;
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        track.style.animationPlayState = entry.isIntersecting ? "running" : "paused";
      },
      { threshold: 0 }
    );
    io.observe(wrap);

    return () => io.disconnect();
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const btn = btnRef.current;
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const x = ((e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2)) * 14;
    const y = ((e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2)) * 14;
    gsap.to(btn, { x, y, scale: 1.04, duration: 0.25, ease: "power2.out" });
  };

  const handleMouseLeave = () => {
    const btn = btnRef.current;
    if (!btn) return;
    gsap.to(btn, { x: 0, y: 0, scale: 1, duration: 0.7, ease: "elastic.out(1, 0.4)" });
  };

  const scrollToTop = () => {
    if (window.__lenis) {
      window.__lenis.scrollTo(0, {
        duration: 1.4,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const tickerItems = [
    "YASH SANDEEP SHINDE",
    "JAVA",
    "C++",
    "OPEN SOURCE",
    "HACKATHONS",
    "COMPUTER SCIENCE '27",
  ];

  const duplicated = [...tickerItems, ...tickerItems, ...tickerItems, ...tickerItems];

  return (
    <footer className="relative bg-black text-white border-t border-white/10 overflow-hidden select-none max-lg:pb-[calc(max(1rem,env(safe-area-inset-bottom)))]">
      <div ref={marqueeWrapRef} className="py-6 border-b border-white/10 overflow-hidden">
        <div
          ref={trackRef}
          className="flex gap-8 whitespace-nowrap w-max animate-[marquee_40s_linear_infinite]"
        >
          {duplicated.map((item, idx) => (
            <div
              key={`${item}-${idx}`}
              aria-hidden={idx >= tickerItems.length ? true : undefined}
              className="flex items-center gap-8 font-mono text-xs uppercase tracking-widest text-white/70"
            >
              <span>{item}</span>
              <span aria-hidden="true" className="text-white/30">✦</span>
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-12 py-16 sm:py-24 space-y-16 max-lg:py-20 max-lg:px-5 max-sm:space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 max-sm:items-center max-sm:text-center">
          <div className="max-sm:flex max-sm:flex-col max-sm:items-center">
            <div className="font-mono text-xs uppercase tracking-widest text-white/70 mb-3">
              KOLHAPUR, MH, INDIA // 16.7050° N, 74.2433° E
            </div>
            <div className="font-mono text-2xl sm:text-4xl text-white font-bold tracking-tight flex items-center h-10">
              {timeChars.map((char, index) => (
                <span
                  key={`col-${index}`}
                  className="inline-block overflow-hidden relative max-lg:!w-[0.75em]"
                  style={{ width: char === " " ? "0.45em" : char === ":" ? "0.35em" : "0.62em" }}
                >
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span
                      key={`${char}-${index}`}
                      initial={{ y: 8, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -8, opacity: 0 }}
                      transition={{ duration: 0.22, ease: "easeOut" }}
                      className="inline-block"
                    >
                      {char}
                    </motion.span>
                  </AnimatePresence>
                </span>
              ))}
            </div>
          </div>

          <button
            ref={btnRef}
            onClick={scrollToTop}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="self-start md:self-auto px-6 py-4 rounded-full border border-white/20 bg-white/5 hover:border-white hover:bg-white hover:text-black transition-[border-color,background-color,color,transform] duration-300 font-mono text-xs uppercase tracking-widest flex items-center gap-3 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none max-sm:self-center max-lg:min-h-[44px]"
            aria-label="Back to top"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

        <div className="pt-12 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6 font-mono text-xs uppercase tracking-widest text-white/70 max-sm:flex-col max-sm:items-center max-sm:text-center max-sm:gap-6">
          <div className="max-sm:text-center max-sm:leading-relaxed">© 2026 Yash Sandeep Shinde. Built with Next.js, GSAP & Tailwind.</div>

          <div className="flex items-center gap-6 max-sm:flex-wrap max-sm:justify-center max-sm:gap-x-5 max-sm:gap-y-2">
            <a
              href="/Yash_Shinde.pdf"
              download="Yash_Shinde_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Download Resume PDF"
              className="hover:text-white transition-colors !inline-flex items-center gap-1.5 focus-visible:ring-1 focus-visible:ring-white focus-visible:outline-none link-hover max-lg:min-h-[44px] max-lg:min-w-[44px] max-lg:justify-center max-lg:px-2"
            >
              <FileText className="w-3.5 h-3.5 text-white/60 shrink-0" />
              <span>Resume</span>
            </a>
            {social.map((link) => {
              const icon =
                link.name === "GitHub" ? (
                  <GithubIcon className="w-3.5 h-3.5 text-white/60 shrink-0" />
                ) : link.name === "LinkedIn" ? (
                  <LinkedinIcon className="w-3.5 h-3.5 text-white/60 shrink-0" />
                ) : (
                  <Mail className="w-3.5 h-3.5 text-white/60 shrink-0" />
                );
              return (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.name}
                  className="hover:text-white transition-colors !inline-flex items-center gap-1.5 focus-visible:ring-1 focus-visible:ring-white focus-visible:outline-none link-hover max-lg:min-h-[44px] max-lg:min-w-[44px] max-lg:justify-center max-lg:px-2"
                >
                  {icon}
                  <span>{link.name}</span>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
}
