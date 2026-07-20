import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Mafely — shadcn-style className helper.
 * Merges conditional classes (clsx) and de-dupes conflicting Tailwind
 * utilities (tailwind-merge) so palette overrides like `text-coral`
 * cleanly win over a component's default `text-soft-cream`.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
