import { total } from "./duration.js";

/** The mean minutes of durations such as `1h20m`. */
export function mean(texts) {
  return total(texts) / texts.length;
}
