/**
 * Tiny fuzzy matcher (subsequence + bonus for consecutive runs).
 * Returns a score >= 0 for a match, or `null` for no match.
 *
 * Higher is better. Bonuses are layered to roughly mirror common
 * command-palette ranking:
 *   - +1 per matched character
 *   - +5 per matched character that's also consecutive with the previous
 *   - +10 if the match starts at the very beginning of the target
 *   - +5 per word boundary match (after space/dash/underscore)
 *   - small penalty for the gap from the start (so earlier matches rank higher)
 */
export function fuzzyScore(query: string, target: string): number | null {
  const q = query.trim().toLowerCase();
  if (q === "") return 0;
  const t = target.toLowerCase();

  let score = 0;
  let qi = 0;
  let prevMatchIdx = -2;
  let firstMatchIdx = -1;

  for (let i = 0; i < t.length && qi < q.length; i++) {
    const c = t[i];
    if (c !== q[qi]) continue;

    if (firstMatchIdx === -1) {
      firstMatchIdx = i;
      if (i === 0) score += 10;
    }
    score += 1;
    if (i === prevMatchIdx + 1) score += 5;
    if (i > 0 && /[\s\-_/]/.test(t[i - 1] ?? "")) score += 5;
    prevMatchIdx = i;
    qi++;
  }

  if (qi < q.length) return null;

  // Penalty for late start (mild).
  score -= Math.min(firstMatchIdx, 5);
  return score;
}

/** Best score across multiple search terms — null if none match. */
export function fuzzyMatchAny(query: string, terms: string[]): number | null {
  let best: number | null = null;
  for (const term of terms) {
    const s = fuzzyScore(query, term);
    if (s === null) continue;
    if (best === null || s > best) best = s;
  }
  return best;
}
