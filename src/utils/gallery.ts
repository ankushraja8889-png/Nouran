export type MemoryCategory = 'all' | 'together' | 'nouran' | 'me' | 'keepsakes';

export type GallerySectionTab = MemoryCategory | 'videos';

export interface MemoryItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  caption: string;
  category: Exclude<MemoryCategory, 'all'>;
  momentLabel: string;
  aspectClass: string;
  objectPositionClass: string;
  /** Optional CSS rotation degrees for photos saved sideways */
  rotationDeg?: number;
  /** Extra scale applied when rotating inside a clipped frame so corners stay filled */
  rotatedScale?: number;
  /** Gentle polaroid resting tilt for visual charm */
  tiltClass: string;
  featured?: boolean;
}

export interface VideoMemoryItem {
  id: string;
  title: string;
  caption: string;
  placeholderPath: string;
  posterSrc: string;
  durationHint: string;
}

export function filterMemories(
  items: readonly MemoryItem[],
  category: MemoryCategory,
): MemoryItem[] {
  if (category === 'all') {
    return [...items];
  }
  return items.filter((item) => item.category === category);
}

export function wrapIndex(current: number, delta: number, total: number): number {
  if (total <= 0) {
    return 0;
  }
  return ((current + delta) % total + total) % total;
}

export function formatCounter(index: number, total: number): string {
  if (total <= 0) {
    return '0 / 0';
  }
  const safeIndex = wrapIndex(index, 0, total);
  return `${safeIndex + 1} / ${total}`;
}

export function formatAudioTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) {
    return '0:00';
  }
  const whole = Math.floor(seconds);
  const mins = Math.floor(whole / 60);
  const secs = whole % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export function getImageTransformStyle(item: Pick<MemoryItem, 'rotationDeg' | 'rotatedScale'>): string | undefined {
  if (!item.rotationDeg) {
    return undefined;
  }
  const scale = item.rotatedScale ?? 1.38;
  return `rotate(${item.rotationDeg}deg) scale(${scale})`;
}

export function countMemoriesByCategory(
  items: readonly MemoryItem[],
): Record<MemoryCategory, number> {
  const counts: Record<MemoryCategory, number> = {
    all: items.length,
    together: 0,
    nouran: 0,
    me: 0,
    keepsakes: 0,
  };
  for (const item of items) {
    counts[item.category] += 1;
  }
  return counts;
}
