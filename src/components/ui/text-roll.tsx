"use client"

/**
 * Mafely — TextRoll
 * ------------------
 * A letter-by-letter "roll" animation used on Mafely's big statement words
 * (the Manifesto section). On hover, each character rolls up and its copy
 * rolls in from below — a small, delightful cause→effect touch that makes the
 * brand feel alive without being noisy.
 *
 * Palette note: the default color is Mafely `soft-cream` (readable on our dark
 * plum/cocoa surfaces). Callers override per-word with palette accents
 * (mint / lavender / coral / yellow) via `className` — `cn()` de-dupes so the
 * override always wins.
 *
 * Rendered as an Astro React island (`client:visible`), so it only ships JS
 * once the section scrolls into view.
 */

import React from "react"
import { motion } from "motion/react"

import { cn } from "@/lib/utils"

const STAGGER = 0.035

export default function TextRoll({
  children,
  className,
  center = false,
}: {
  children: string
  className?: string
  center?: boolean
}) {
  return (
    <motion.span
      initial="initial"
      whileHover="hovered"
      className={cn(
        "relative block overflow-hidden text-soft-cream",
        className
      )}
      style={{
        lineHeight: 0.85,
      }}
    >
      {/* Top Text (Slides up) */}
      <div>
        {children.split("").map((l, i) => {
          const delay = center
            ? STAGGER * Math.abs(i - (children.length - 1) / 2)
            : STAGGER * i

          return (
            <motion.span
              variants={{
                initial: {
                  y: 0,
                },
                hovered: {
                  y: "-100%",
                },
              }}
              transition={{
                ease: "easeInOut",
                delay,
              }}
              className="inline-block"
              key={i}
            >
              {l === " " ? " " : l}
            </motion.span>
          )
        })}
      </div>

      {/* Bottom Text (Slides in from bottom) */}
      <div className="absolute inset-0">
        {children.split("").map((l, i) => {
          const delay = center
            ? STAGGER * Math.abs(i - (children.length - 1) / 2)
            : STAGGER * i

          return (
            <motion.span
              variants={{
                initial: {
                  y: "100%",
                },
                hovered: {
                  y: 0,
                },
              }}
              transition={{
                ease: "easeInOut",
                delay,
              }}
              className="inline-block"
              key={i}
            >
              {l === " " ? " " : l}
            </motion.span>
          )
        })}
      </div>
    </motion.span>
  )
}
