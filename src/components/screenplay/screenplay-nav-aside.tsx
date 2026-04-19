"use client"

import { Fragment, useEffect, useState } from "react"

import type { NavAct, NavScene } from "@/lib/screenplay/parse-screenplay"
import { cn } from "@/lib/utils"

export function ScreenplayNavAside({
  acts,
  scenes,
  navLabel,
  navAria,
}: {
  acts: readonly NavAct[]
  scenes: readonly NavScene[]
  navLabel: string
  navAria: string
}) {
  const [activeSceneId, setActiveSceneId] = useState<string | null>(null)

  useEffect(() => {
    const headings = document.querySelectorAll<HTMLElement>(
      '#main h2[id^="sc-"]'
    )
    if (!headings.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting)
        if (!visible.length) return
        const best = visible.reduce((a, b) =>
          (b.intersectionRatio ?? 0) > (a.intersectionRatio ?? 0) ? b : a
        )
        const id = best.target.id
        if (id) setActiveSceneId(id)
      },
      {
        root: null,
        rootMargin: "-32% 0px -38% 0px",
        threshold: [0, 0.08, 0.15, 0.25, 0.4, 0.6, 0.85, 1],
      }
    )

    headings.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const scrollbarHidden =
    "overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"

  return (
    <aside
      className="lg:sticky lg:top-24 lg:flex lg:h-[calc(100vh-6rem)] lg:max-h-[calc(100vh-6rem)] lg:min-h-0 lg:w-56 lg:shrink-0 lg:flex-col xl:w-64"
    >
      <nav
        className="flex min-h-0 flex-1 flex-col text-sm"
        aria-label={navAria}
      >
        <p className="mb-3 shrink-0 font-bold uppercase tracking-[0.2em] text-foreground">
          {navLabel}
        </p>
        <ul className={`min-h-0 flex-1 space-y-1.5 text-left ${scrollbarHidden}`}>
          {acts.map((a, actIndex) => (
            <Fragment key={a.id}>
              {actIndex > 0 ? (
                <li className="pt-3" aria-hidden>
                  <span className="block border-t border-border" />
                </li>
              ) : null}
              <li>
                <a
                  href={`#${a.id}`}
                  className="block font-medium text-foreground transition hover:text-brand"
                >
                  {a.label}
                </a>
              </li>
              {scenes
                .filter((s) => s.actId === a.id)
                .map((s) => (
                  <li key={s.id} className="pl-2">
                    <a
                      href={`#${s.id}`}
                      className={cn(
                        "block transition hover:text-foreground",
                        s.id === activeSceneId
                          ? "font-medium text-foreground"
                          : "text-muted-foreground"
                      )}
                    >
                      <span className="opacity-70">
                        {s.actId === "act-1" ? "I · " : "II · "}
                      </span>
                      {s.label}
                    </a>
                  </li>
                ))}
            </Fragment>
          ))}
        </ul>
      </nav>
    </aside>
  )
}
