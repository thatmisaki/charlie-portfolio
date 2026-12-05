import clsx, { type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Resolves conditional CSS classes and merges according to TailwindCSS.
 *
 * @param inputs the list of `ClassValue` to resolve.
 *
 * @returns the combined CSS class string.
 */
export default function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
