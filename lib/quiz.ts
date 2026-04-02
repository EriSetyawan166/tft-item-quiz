import { Item } from './items';

export type Weights = Record<string, number>;

export function weightedPick(pool: Item[], weights: Weights): Item {
  const ws = pool.map((i) => weights[i.name] ?? 1);
  const sum = ws.reduce((a, b) => a + b, 0);
  let r = Math.random() * sum;
  for (let i = 0; i < pool.length; i++) {
    r -= ws[i];
    if (r <= 0) return pool[i];
  }
  return pool[pool.length - 1];
}

export function wrongOptions(correct: Item, pool: Item[]): Item[] {
  return pool
    .filter((i) => i.name !== correct.name)
    .sort(() => Math.random() - 0.5)
    .slice(0, 3);
}

export function shuffled<T>(arr: T[]): T[] {
  return [...arr].sort(() => Math.random() - 0.5);
}
