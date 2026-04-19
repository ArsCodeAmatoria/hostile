"use client"

import { useTheme } from "next-themes"
import { useEffect, useState } from "react"

import { cn } from "@/lib/utils"

type ThemeLabels = {
  ariaToLight: string
  ariaToDark: string
  labelLight: string
  labelDark: string
}

/** Switches between light red field (light) and deep red field (dark). */
export function ThemeToggle({
  className,
  labels,
}: {
  className?: string
  labels: ThemeLabels
}) {
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <span
        className={cn(
          "inline-flex h-11 min-w-25 items-center justify-center rounded-full px-4 text-[11px] font-semibold uppercase tracking-[0.2em] opacity-0",
          className
        )}
        aria-hidden
      >
        …
      </span>
    )
  }

  const mode = resolvedTheme === "dark" ? "dark" : "light"
  const isDark = mode === "dark"

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className={cn(
        "inline-flex h-11 min-w-25 items-center justify-center rounded-full border border-border px-4 text-[11px] font-semibold uppercase tracking-[0.22em] transition-colors",
        isDark
          ? "bg-brand-light text-brand-red"
          : "bg-brand-red text-brand-light",
        className
      )}
      aria-label={isDark ? labels.ariaToLight : labels.ariaToDark}
    >
      {isDark ? labels.labelLight : labels.labelDark}
    </button>
  )
}
