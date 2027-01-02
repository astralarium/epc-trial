const PART = /^(?:(\d+)h)?(?:(\d+)m)?$/;

/** The minutes of a text such as `1h20m`, `45m` or `2h`. */
export function parse(text) {
  const found = PART.exec(text.trim());
  if (!found || (found[1] === undefined && found[2] === undefined)) {
    throw new Error(`cannot read the duration "${text}"`);
  }
  return Number(found[1] ?? 0) * 60 + Number(found[2] ?? 0);
}

export function format(minutes) {
  return `${Math.floor(minutes / 60)}h${minutes % 60}m`;
}

export function totalMinutes(texts) {
  return texts.reduce((sum, text) => sum + parse(text), 0);
}
