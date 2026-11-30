/** Tiny class combiner for the UI primitives in this project. */
export function cn(...inputs) {
  return inputs.flat(Infinity).filter(Boolean).join(" ");
}
