// Client-side case matching shared by the home search and /cases/.
// A pasted error message rarely matches every word, so long queries need half their words.
const STOP = new Set(["the", "a", "an", "to", "of", "in", "on", "is", "and", "or", "for", "with", "at", "by", "it", "be", "not", "that", "this", "from", "as", "but", "you", "your"]);
export function tokens(q: string) {
  return q.toLowerCase().split(/[\s,;:()"'`<>]+/).filter((w) => w.length > 1 && !STOP.has(w));
}
export function score(title: string, rest: string, toks: string[]) {
  if (!toks.length) return 1;
  let hit = 0, s = 0;
  for (const w of toks) {
    if (title.includes(w)) { hit++; s += 3; } else if (rest.includes(w)) { hit++; s += 1; }
  }
  const need = toks.length <= 2 ? toks.length : Math.ceil(toks.length / 2);
  return hit >= need ? s : 0;
}

