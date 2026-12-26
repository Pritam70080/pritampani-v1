"use client"

import { useSyncExternalStore } from "react"
import { Moon, Sun } from "lucide-react"
import { AnimatePresence, motion } from "motion/react"
import { useTheme } from "next-themes"

export function ThemeToggler() {
  const { resolvedTheme, setTheme } = useTheme()
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  )

  const isDark = resolvedTheme === "dark"
  const nextTheme = isDark ? "light" : "dark"

  return (
    <button
      type="button"
      onClick={() => setTheme(nextTheme)}
      aria-label={mounted ? `Switch to ${nextTheme} mode` : "Toggle theme"}
      className="inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-md bg-linear-to-b from-neutral-50 to-neutral-200 text-foreground ring-1 ring-white/20 ring-offset-2 ring-inset border transition-all hover:bg-muted focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 dark:border-neutral-700 dark:from-neutral-700 dark:to-neutral-950 dark:ring-offset-neutral-900"
    >
      <AnimatePresence mode="wait" initial={false}>
        {mounted &&
          (isDark ? (
            <motion.span
              key="sun"
              className="absolute"
              initial={{ opacity: 0, rotate: -90, scale: 0 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              exit={{ opacity: 0, rotate: 90, scale: 0 }}
              transition={{ duration: 0.15, ease: "easeOut" }}
            >
              <Sun className="h-4 w-4" />
            </motion.span>
          ) : (
            <motion.span
              key="moon"
              className="absolute"
              initial={{ opacity: 0, rotate: 90, scale: 0 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              exit={{ opacity: 0, rotate: -90, scale: 0 }}
              transition={{ duration: 0.15, ease: "easeOut" }}
            >
              <Moon className="h-4 w-4" />
            </motion.span>
          ))}
      </AnimatePresence>
      <span className="sr-only">Toggle theme</span>
    </button>
  )
}
