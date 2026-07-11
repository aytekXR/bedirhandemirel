/** Join class names, skipping falsy values. */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

/** Zero-pad a 1-based index for mono labels: 1 -> "01". */
export function pad(n: number): string {
  return String(n).padStart(2, "0");
}
