"use client"

/**
 * Mafely — ManifestoWords
 * -----------------------
 * The four verbs at the heart of Mafely, shown as oversized display words.
 * Two layers of motion:
 *   1. Entrance — each word slides/fades up in sequence as the section scrolls
 *      into view (Motion `whileInView`, staggered).
 *   2. Hover — each word does a per-letter "roll" via <TextRoll>, a playful
 *      reward for exploring.
 * Both respect prefers-reduced-motion (entrance offset collapses to a fade).
 */

import { motion, useReducedMotion } from "motion/react"
import TextRoll from "@/components/ui/text-roll"

const words = [
  { label: "Discover", accent: "text-mint" },
  { label: "Connect", accent: "text-lavender" },
  { label: "Meet up", accent: "text-coral" },
  { label: "Belong", accent: "text-yellow" },
]

export default function ManifestoWords() {
  const reduce = useReducedMotion()

  return (
    <ul className="flex flex-col items-center gap-1 sm:gap-2">
      {words.map((word, i) => (
        <motion.li
          key={word.label}
          initial={{ opacity: 0, y: reduce ? 0 : 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
          transition={{
            duration: 0.6,
            delay: i * 0.08,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="relative flex cursor-default flex-col items-center overflow-visible"
        >
          <TextRoll
            center
            className={`font-display text-6xl font-semibold uppercase leading-[0.85] tracking-tight sm:text-7xl lg:text-8xl ${word.accent}`}
          >
            {word.label}
          </TextRoll>
        </motion.li>
      ))}
    </ul>
  )
}
