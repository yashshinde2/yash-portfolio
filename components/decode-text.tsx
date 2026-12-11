"use client"
import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const activeDecoders = new Set<() => boolean>()
let tickerActive = false

const sharedTick = () => {
  for (const step of activeDecoders) {
    if (!step()) {
      activeDecoders.delete(step)
    }
  }
  if (activeDecoders.size === 0 && tickerActive) {
    gsap.ticker.remove(sharedTick)
    tickerActive = false
  }
}

const registerDecoder = (step: () => boolean) => {
  activeDecoders.add(step)
  if (!tickerActive) {
    tickerActive = true
    gsap.ticker.add(sharedTick)
  }
}

const unregisterDecoder = (step: () => boolean) => {
  activeDecoders.delete(step)
  if (activeDecoders.size === 0 && tickerActive) {
    gsap.ticker.remove(sharedTick)
    tickerActive = false
  }
}

type Props = { text: string; className?: string; duration?: number; on?: "scroll" | "hover" }

export function DecodeText({ text, className, duration = 0.9, on = "scroll" }: Props) {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = ref.current!
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return
    let startTime = 0
    const durMs = duration * 1000

    const step = () => {
      const elapsed = performance.now() - startTime
      const p = Math.min(1, elapsed / durMs)
      if (p >= 1) {
        el.textContent = text
        return false
      }
      const reveal = Math.floor(p * text.length)
      let out = ""
      for (let i = 0; i < text.length; i++) {
        const c = text[i]
        out += c === " " || i < reveal ? c : Math.random() > 0.5 ? "1" : "0"
      }
      el.textContent = out
      return true
    }

    const run = () => {
      startTime = performance.now()
      registerDecoder(step)
    }

    if (on === "hover") {
      if (typeof window !== "undefined" && window.matchMedia("(hover: none)").matches) return
      const parent = el.parentElement!
      parent.addEventListener("pointerenter", run)
      return () => {
        parent.removeEventListener("pointerenter", run)
        unregisterDecoder(step)
      }
    }

    el.textContent = text.replace(/\S/g, "0")
    const st = ScrollTrigger.create({
      trigger: el,
      start: "top 88%",
      once: true,
      invalidateOnRefresh: true,
      onEnter: run,
    })
    return () => {
      st.kill()
      unregisterDecoder(step)
    }
  }, [text, duration, on])

  return (
    <span className={`relative inline-block ${className || ""}`} aria-label={text}>
      <span aria-hidden="true" className="invisible">{text}</span>
      <span ref={ref} aria-hidden="true" className="absolute inset-0">
        {text}
      </span>
    </span>
  )
}
