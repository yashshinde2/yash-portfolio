"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { portfolioData } from "@/lib/portfolio-data";
import { BinaryPhoto } from "@/components/binary-photo";
import { BinaryTrail } from "@/components/binary-trail";
import { ArrowDown, ArrowUpRight, Download, Mail } from "lucide-react";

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

function MagneticAnchor({
  children,
  className,
  href,
  ariaLabel,
  download,
  target,
  rel,
}: {
  children: React.ReactNode;
  className?: string;
  href: string;
  ariaLabel?: string;
  download?: boolean | string;
  target?: string;
  rel?: string;
}) {
  const ref = useRef<HTMLAnchorElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - (rect.left + rect.width / 2)) * 0.35;
    const y = (e.clientY - (rect.top + rect.height / 2)) * 0.35;
    gsap.to(el, { x, y, scale: 1.04, duration: 0.25, ease: "power2.out" });
  };

  const handleMouseLeave = () => {
    const el = ref.current;
    if (!el) return;
    gsap.to(el, { x: 0, y: 0, scale: 1, duration: 0.7, ease: "elastic.out(1, 0.4)" });
  };

  return (
    <a
      ref={ref}
      href={href}
      aria-label={ariaLabel}
      download={download}
      target={target}
      rel={rel}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={className}
    >
      {children}
    </a>
  );
}

export function Hero() {
  const { hero, social } = portfolioData;
  const [istTime, setIstTime] = useState("");
  const textRef = useRef<HTMLDivElement>(null);
  const frontTextRef = useRef<HTMLDivElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);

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
      setIstTime(`${formatted} IST`);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const { innerWidth, innerHeight } = window;
    const normX = (e.clientX / innerWidth - 0.5) * 2;
    const normY = (e.clientY / innerHeight - 0.5) * 2;

    const textTargets = [textRef.current, frontTextRef.current].filter(Boolean);
    if (textTargets.length > 0) {
      gsap.to(textTargets, {
        x: normX * -16,
        y: normY * -10,
        duration: 0.6,
        ease: "power2.out",
      });
    }

    if (photoRef.current) {
      gsap.to(photoRef.current, {
        x: normX * 12,
        y: normY * 8,
        duration: 0.6,
        ease: "power2.out",
      });
    }
  };

  const handleMouseLeave = () => {
    const textTargets = [textRef.current, frontTextRef.current].filter(Boolean);
    if (textTargets.length > 0) {
      gsap.to(textTargets, { x: 0, y: 0, duration: 0.8, ease: "power2.out" });
    }
    if (photoRef.current) {
      gsap.to(photoRef.current, { x: 0, y: 0, duration: 0.8, ease: "power2.out" });
    }
  };

  const line1 = "YASH".split("");
  const line2 = "SHINDE".split("");

  const socialIcons: Record<string, React.ReactNode> = {
    GitHub: <GithubIcon className="w-4 h-4" />,
    LinkedIn: <LinkedinIcon className="w-4 h-4" />,
    Email: <Mail className="w-4 h-4" />,
  };

  const socialAriaLabels: Record<string, string> = {
    GitHub: "GitHub profile",
    LinkedIn: "LinkedIn profile",
    Email: "Send email",
  };

  return (
    <section
      data-hero
      id="hero"
      aria-label="Hero"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative h-screen min-h-[680px] w-full overflow-hidden bg-black text-white select-none flex flex-col justify-between pt-20 pb-8 px-6 sm:px-12 border-b border-white/10 max-lg:h-[100svh] max-lg:min-h-[100svh] max-lg:pt-20 max-lg:pb-5 max-lg:px-5"
    >
      <BinaryTrail className="pointer-events-none absolute inset-0 z-[15] h-full w-full mix-blend-difference" />

      <div className="relative z-30 w-full pointer-events-none max-lg:pt-[env(safe-area-inset-top)]">
        <div className="flex items-center justify-between w-full font-mono text-xs uppercase tracking-widest text-white/70 max-lg:text-[11px]">
          <div>B.Tech CSE &apos;27</div>
          <div className="tabular-nums min-w-[12ch] text-right">{istTime || "LIVE IST"}</div>
        </div>
        <div className="hidden max-lg:flex items-center justify-between w-full font-mono text-[11px] uppercase tracking-widest text-white/55 mt-1">
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
            <span>Kolhapur, IN</span>
          </div>
          <div className="flex items-center gap-1">
            <span>Scroll</span>
            <ArrowDown className="w-3 h-3" />
          </div>
        </div>
      </div>

      <div
        ref={textRef}
        className="absolute inset-0 z-10 flex flex-col items-center justify-center pointer-events-none max-lg:justify-start max-lg:pt-[calc(132px+env(safe-area-inset-top))] max-lg:[@media(orientation:landscape)]:pt-[14svh]"
      >
        <h1
          aria-label={hero.name}
          className="text-center font-sans font-black tracking-[-0.04em] uppercase leading-[0.84] text-[18vw] text-white max-lg:text-[min(26vw,19svh)] md:max-lg:text-[min(22vw,22svh)] max-lg:[@media(orientation:landscape)]:text-[min(16vw,18svh)] max-lg:leading-[0.84]"
        >
          <span aria-hidden="true" className="block overflow-hidden">
            {line1.map((char, i) => (
              <motion.span
                key={`l1-${i}`}
                initial={{ y: "115%" }}
                animate={{ y: "0%" }}
                transition={{
                  duration: 0.9,
                  delay: 0.2 + i * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="inline-block"
              >
                {char}
              </motion.span>
            ))}
          </span>

          <span aria-hidden="true" className="block overflow-hidden">
            {line2.map((char, i) => (
              <motion.span
                key={`l2-${i}`}
                initial={{ y: "115%" }}
                animate={{ y: "0%" }}
                transition={{
                  duration: 0.9,
                  delay: 0.4 + i * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="inline-block"
              >
                {char}
              </motion.span>
            ))}
          </span>
        </h1>
      </div>

      <div
        ref={photoRef}
        className="absolute bottom-0 inset-x-0 z-20 pointer-events-none flex justify-center items-end h-[55vh] lg:h-[75vh] w-full max-lg:h-[clamp(360px,59svh,620px)] md:max-lg:h-[60svh] max-lg:[@media(orientation:landscape)]:h-[82svh]"
      >
        <div className="relative h-full w-full max-w-4xl flex items-end justify-center pointer-events-none [mask-image:linear-gradient(to_bottom,black_70%,transparent_100%)]">
          <BinaryPhoto
            src="/yash.png"
            mobileSrc="/yash-tight.png"
            alt={hero.name}
            className="pointer-events-auto filter grayscale contrast-[1.15] w-[min(520px,88vw)] lg:w-[min(820px,54vw)] max-w-full max-lg:h-full max-lg:w-auto max-lg:brightness-[1.06]"
          />
        </div>
      </div>

      <div
        ref={frontTextRef}
        className="absolute inset-0 z-30 flex flex-col items-center justify-center pointer-events-none max-lg:justify-start max-lg:pt-[calc(132px+env(safe-area-inset-top))] max-lg:[@media(orientation:landscape)]:pt-[14svh]"
      >
        <div
          aria-hidden="true"
          className="text-center font-sans font-black tracking-[-0.04em] uppercase leading-[0.84] text-[18vw] pointer-events-none max-lg:text-[min(26vw,19svh)] md:max-lg:text-[min(22vw,22svh)] max-lg:[@media(orientation:landscape)]:text-[min(16vw,18svh)] max-lg:leading-[0.84]"
          style={{
            WebkitTextStroke: "1px rgba(255, 255, 255, 0.35)",
            color: "transparent",
          }}
        >
          <div className="overflow-hidden pointer-events-none">
            {line1.map((char, i) => (
              <motion.span
                key={`fl1-${i}`}
                initial={{ y: "115%" }}
                animate={{ y: "0%" }}
                transition={{
                  duration: 0.9,
                  delay: 0.2 + i * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="inline-block pointer-events-none"
              >
                {char}
              </motion.span>
            ))}
          </div>

          <div className="overflow-hidden pointer-events-none">
            {line2.map((char, i) => (
              <motion.span
                key={`fl2-${i}`}
                initial={{ y: "115%" }}
                animate={{ y: "0%" }}
                transition={{
                  duration: 0.9,
                  delay: 0.4 + i * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="inline-block pointer-events-none"
              >
                {char}
              </motion.span>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-4 font-serif italic text-xl sm:text-3xl md:text-4xl text-white/90 font-normal tracking-wide pointer-events-none max-lg:absolute max-lg:inset-x-0 max-lg:bottom-[142px] md:max-lg:bottom-[154px] max-lg:mt-0 max-lg:[@media(orientation:landscape)]:static max-lg:[@media(orientation:landscape)]:mt-2 max-lg:text-xl max-lg:px-4 max-lg:text-center"
        >
          {hero.headline}
        </motion.div>
      </div>

      <div className="pointer-events-none absolute bottom-0 inset-x-0 h-40 bg-gradient-to-t from-black via-black/80 to-transparent z-25 max-lg:h-44" />

      <div className="relative z-40 w-full flex flex-col sm:flex-row items-center sm:items-end justify-between gap-6 pointer-events-none max-lg:pb-[calc(max(0.5rem,env(safe-area-inset-bottom)))] max-lg:gap-3">
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-white/70 max-lg:hidden">
          <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
          <span>Kolhapur, IN</span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 max-lg:w-full max-lg:flex-col max-lg:gap-2.5">
          <div className="flex items-center justify-center gap-3 max-lg:grid max-lg:grid-cols-2 max-lg:gap-[10px] max-lg:w-full md:max-lg:max-w-[520px]">
            <MagneticAnchor
              href="#projects"
              className="pointer-events-auto px-6 py-3 rounded-full bg-white text-black font-mono text-xs uppercase tracking-widest font-semibold hover:bg-white/90 transition-[background-color,transform] flex items-center justify-center gap-1.5 max-lg:w-full max-lg:h-12 max-lg:min-h-[48px] max-lg:px-2 max-lg:py-0 max-lg:text-[11px] max-lg:tracking-wider max-lg:whitespace-nowrap"
            >
              <span>View Projects</span>
              <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
            </MagneticAnchor>

            <MagneticAnchor
              href={hero.resumeLink}
              download="Yash_Shinde_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              ariaLabel="Download Yash Shinde Resume PDF"
              className="pointer-events-auto px-6 py-3 rounded-full border border-white/20 text-white font-mono text-xs uppercase tracking-widest hover:border-white hover:bg-white/10 transition-[border-color,background-color,transform] flex items-center justify-center gap-1.5 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none max-lg:w-full max-lg:h-12 max-lg:min-h-[48px] max-lg:px-2 max-lg:py-0 max-lg:text-[11px] max-lg:tracking-wider max-lg:whitespace-nowrap"
            >
              <span>Download Resume</span>
              <Download className="w-3.5 h-3.5 shrink-0" />
            </MagneticAnchor>
          </div>

          <div className="flex items-center gap-1 pl-2 max-lg:pt-0 max-lg:pl-0 max-lg:gap-2">
            {social.map((link) => {
              const isExternal = link.url.startsWith("http");
              return (
                <MagneticAnchor
                  key={link.name}
                  href={link.url}
                  ariaLabel={socialAriaLabels[link.name] || link.name}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                  className="pointer-events-auto w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/70 hover:text-white hover:border-white hover:bg-white/10 transition-[border-color,background-color,color,transform] focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none max-lg:w-11 max-lg:h-11 max-lg:min-w-[44px] max-lg:min-h-[44px]"
                >
                  {socialIcons[link.name] || <ArrowUpRight className="w-3.5 h-3.5" />}
                </MagneticAnchor>
              );
            })}
          </div>
        </div>

        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-white/70 max-lg:hidden">
          <span>Scroll</span>
          <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
        </div>
      </div>
    </section>
  );
}
