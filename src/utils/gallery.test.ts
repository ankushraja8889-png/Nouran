import test from 'node:test';
import assert from 'node:assert/strict';
import {
  countMemoriesByCategory,
  filterMemories,
  formatAudioTime,
  formatCounter,
  getImageTransformStyle,
  wrapIndex,
  type MemoryItem,
} from './gallery';

const SAMPLE_ITEMS: MemoryItem[] = [
  {
    id: '1',
    src: '/assets/a.jpg',
    alt: 'Together 1',
    title: 'First Memory',
    caption: 'Caption 1',
    category: 'together',
    momentLabel: 'Chapter One',
    aspectClass: 'aspect-[4/5]',
    objectPositionClass: 'object-center',
    tiltClass: 'rotate-0',
  },
  {
    id: '2',
    src: '/assets/b.jpg',
    alt: 'Nouran 1',
    title: 'Her Smile',
    caption: 'Caption 2',
    category: 'nouran',
    momentLabel: 'Favorite Portrait',
    aspectClass: 'aspect-[4/5]',
    objectPositionClass: 'object-top',
    tiltClass: '-rotate-1',
  },
  {
    id: '3',
    src: '/assets/c.jpg',
    alt: 'Me 1',
    title: 'Sideways Selfie',
    caption: 'Caption 3',
    category: 'me',
    momentLabel: 'Late Night',
    aspectClass: 'aspect-[4/5]',
    objectPositionClass: 'object-center',
    rotationDeg: -90,
    rotatedScale: 1.78,
    tiltClass: 'rotate-1',
  },
  {
    id: '4',
    src: '/assets/d.jpg',
    alt: 'Keepsake 1',
    title: 'Star Charm',
    caption: 'Caption 4',
    category: 'keepsakes',
    momentLabel: 'Our Charms',
    aspectClass: 'aspect-square',
    objectPositionClass: 'object-center',
    tiltClass: 'rotate-0',
  },
];

test('filterMemories returns all items for "all" and narrows by category', () => {
  assert.equal(filterMemories(SAMPLE_ITEMS, 'all').length, 4);
  assert.deepEqual(
    filterMemories(SAMPLE_ITEMS, 'nouran').map((item) => item.id),
    ['2'],
  );
  assert.deepEqual(
    filterMemories(SAMPLE_ITEMS, 'keepsakes').map((item) => item.id),
    ['4'],
  );
});

test('wrapIndex cycles forward and backward across gallery boundaries', () => {
  assert.equal(wrapIndex(0, -1, 4), 3);
  assert.equal(wrapIndex(3, 1, 4), 0);
  assert.equal(wrapIndex(1, 2, 4), 3);
  assert.equal(wrapIndex(0, 5, 4), 1);
  assert.equal(wrapIndex(2, -5, 4), 1);
  assert.equal(wrapIndex(0, 1, 0), 0);
});

test('formatCounter prints 1-based counter safely', () => {
  assert.equal(formatCounter(0, 14), '1 / 14');
  assert.equal(formatCounter(13, 14), '14 / 14');
  assert.equal(formatCounter(-1, 14), '14 / 14');
  assert.equal(formatCounter(0, 0), '0 / 0');
});

test('formatAudioTime formats seconds as m:ss and handles invalid values', () => {
  assert.equal(formatAudioTime(0), '0:00');
  assert.equal(formatAudioTime(65), '1:05');
  assert.equal(formatAudioTime(125.9), '2:05');
  assert.equal(formatAudioTime(-4), '0:00');
  assert.equal(formatAudioTime(Number.NaN), '0:00');
});

test('getImageTransformStyle outputs rotate/scale only when rotated', () => {
  assert.equal(getImageTransformStyle({}), undefined);
  assert.equal(
    getImageTransformStyle({ rotationDeg: -90, rotatedScale: 1.78 }),
    'rotate(-90deg) scale(1.78)',
  );
});

test('countMemoriesByCategory tallies every category accurately', () => {
  assert.deepEqual(countMemoriesByCategory(SAMPLE_ITEMS), {
    all: 4,
    together: 1,
    nouran: 1,
    me: 1,
    keepsakes: 1,
  });
});
