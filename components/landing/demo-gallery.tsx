"use client"

import { useRef, useState } from "react"
import { cn } from "@/lib/utils"
import { trackCta } from "@/lib/analytics"

type Demo = { slug: string; title: string; summary: string }

const DEMOS: Demo[] = [
  {
    slug: "fair-value",
    title: "Fair Value",
    summary: "Move one assumption and watch the valuation and the chart change together.",
  },
  {
    slug: "screener",
    title: "Screener",
    summary: "Run the same model across many companies to see where each one sits.",
  },
  {
    slug: "repository",
    title: "Repository",
    summary: "Save every valuation and come back to your numbers anytime.",
  },
  {
    slug: "news",
    title: "News",
    summary: "See which of your assumptions today's headlines actually test.",
  },
  {
    slug: "alerts",
    title: "Target-price alerts",
    summary: "Get an email when a price reaches the number you worked out.",
  },
]

export function DemoGallery() {
  const [active, setActive] = useState(DEMOS[0])
  const videoRef = useRef<HTMLVideoElement>(null)
  const trackedPlays = useRef(new Set<string>())

  function select(demo: Demo) {
    if (demo.slug === active.slug) return
    setActive(demo)
    // Playing with sound is allowed here because the visitor just clicked.
    requestAnimationFrame(() => {
      videoRef.current?.play().catch(() => {})
    })
  }

  function handlePlay() {
    if (trackedPlays.current.has(active.slug)) return
    trackedPlays.current.add(active.slug)
    trackCta({ event: "select_content", location: "demos", label: `${active.title} demo` })
  }

  return (
    <div className="flex flex-col items-center gap-8 lg:flex-row lg:items-start lg:justify-center lg:gap-14">
      <div
        role="tablist"
        aria-label="Product demos"
        className="flex w-full gap-2 overflow-x-auto pb-1 lg:w-[380px] lg:flex-col lg:gap-3 lg:overflow-visible lg:pb-0"
      >
        {DEMOS.map((demo) => {
          const selected = demo.slug === active.slug
          return (
            <button
              key={demo.slug}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls="demo-player"
              onClick={() => select(demo)}
              className={cn(
                "shrink-0 rounded-2xl border px-4 py-2.5 text-left transition-colors lg:px-5 lg:py-4",
                selected
                  ? "border-[#3880f4]/60 bg-[#3880f4]/10"
                  : "border-white/[0.08] bg-[rgba(14,20,34,0.9)] hover:border-white/20",
              )}
            >
              <span className={cn("block text-[15px] font-semibold lg:text-[18px]", selected ? "text-white" : "text-white/80")}>
                {demo.title}
              </span>
              <span className="mt-1 hidden text-[14px] leading-[1.4] text-white/65 lg:block">{demo.summary}</span>
            </button>
          )
        })}
      </div>

      <div className="flex w-full max-w-[340px] flex-col gap-3">
        <div
          id="demo-player"
          role="tabpanel"
          aria-label={`${active.title} demo`}
          className="overflow-hidden rounded-[28px] border border-white/[0.1] bg-black shadow-[0_20px_60px_-20px_rgba(0,210,255,0.35)]"
        >
          <video
            key={active.slug}
            ref={videoRef}
            className="block aspect-[390/844] w-full bg-black"
            controls
            playsInline
            preload="metadata"
            poster={`/demos/${active.slug}.jpg`}
            onPlay={handlePlay}
          >
            <source src={`/demos/${active.slug}.mp4`} type="video/mp4" />
            <track kind="captions" src={`/demos/${active.slug}.vtt`} srcLang="en" label="English" default />
          </video>
        </div>
        <p className="text-center text-[14px] leading-[1.4] text-white/65 lg:hidden">{active.summary}</p>
        <p className="text-center text-[12px] text-white/45">Captions on. Educational tool, not investment advice.</p>
      </div>
    </div>
  )
}
