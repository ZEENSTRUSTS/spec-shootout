import type { Product } from '../data/types';
import { filmingOnly, scoresFor } from './scoring';
import { verdict, type Priority } from './verdict';

export interface Ranked {
  p: Product;
  rank: number;
  /** null = not scored on this (a cinema camera, ranked for photos) */
  score: number | null;
  /** one-line headline: why it sits where it does */
  headline: string;
  /** #1: what it beats the runner-up on. Others: what #1 does better. */
  why: string[];
  /** not #1: where it beats #1 anyway */
  edge: string[];
}

/** The upgrade advisor phrases points as "moving from A to B"; reword them as plain comparisons. */
const tidy = (t: string) =>
  t
    .replace(/\s+vs\s+—\s*fps/g, ' (the other can’t)')
    .replace(/\s+vs\s+—/g, '')
    .replace(/^Gains /, '')
    .replace(/^Adds:? (an? )?(\S)/, (_, _a, c: string) => c.toUpperCase())
    .replace(/\(from ([^)]+)\)/g, '(vs $1)');

const FOCUS: Record<Priority, string> = { hybrid: 'overall', photo: 'photo', video: 'video', flight: 'flying' };

/** The score a product is ranked on. With a cinema camera among them, everyone is ranked on filming unless the question is about photos. */
export const priorityScore = (p: Product, priority: Priority, among: Product[] = []) => {
  const s = scoresFor(p);
  if (priority === 'photo') return s.photo;
  if (priority === 'video' || filmingOnly([p, ...among])) return s.video;
  return priority === 'flight' ? s.flight ?? s.overall : s.overall;
};

/** Rank 3–4 products and explain each position, with no assumption about which one you own. */
export function rankWithReasons(items: Product[], priority: Priority): Ranked[] {
  const of = (p: Product) => priorityScore(p, priority, items);
  const film = priority !== 'photo' && filmingOnly(items);
  const sorted = [...items].sort((a, b) => of(b) - of(a));
  const top = sorted[0];
  const second = sorted[1];
  const topScore = of(top);
  const focus = film ? 'filming' : FOCUS[priority];

  return sorted.map((p, i) => {
    const score = of(p);
    if (priority === 'photo' && scoresFor(p).basis === 'film' && !score)
      return { p, rank: i + 1, score: null, headline: 'Built for filming, so it has no photo score.', why: [], edge: [] };
    if (i === 0) {
      const lead = topScore - of(second);
      return {
        p,
        rank: 1,
        score,
        headline: lead > 0 ? `Best ${focus} score here, ${lead} point${lead > 1 ? 's' : ''} ahead of the ${second.model}.` : `Joint best ${focus} score with the ${second.model}.`,
        why: verdict(second, top, priority, film)
          .gains.slice(0, 3)
          .map((g) => tidy(g.text)),
        edge: [],
      };
    }
    const gap = topScore - score;
    return {
      p,
      rank: i + 1,
      score,
      headline: gap > 0 ? `${gap} point${gap > 1 ? 's' : ''} behind the ${top.model}.` : `Level with the ${top.model} on score.`,
      why: verdict(p, top, priority, film)
        .gains.slice(0, 2)
        .map((g) => tidy(g.text)),
      edge: verdict(top, p, priority, film)
        .gains.slice(0, 2)
        .map((g) => tidy(g.text)),
    };
  });
}
