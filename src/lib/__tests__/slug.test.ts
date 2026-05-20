import { describe, expect, it } from 'vitest';
import { buildFilename, dedupeName, slugify, stripExtension } from '../slug';

describe('slugify', () => {
  it('lowercases and dash-separates', () => {
    expect(slugify('Coffee Grinder EK43')).toBe('coffee-grinder-ek43');
  });

  it('folds diacritics to ASCII', () => {
    expect(slugify('Café Crème')).toBe('cafe-creme');
  });

  it('trims leading and trailing separators', () => {
    expect(slugify('  --Hello--  ')).toBe('hello');
  });

  it('falls back to "image" when nothing usable remains', () => {
    expect(slugify('!!!')).toBe('image');
  });
});

describe('stripExtension', () => {
  it('removes a trailing extension', () => {
    expect(stripExtension('photo.JPG')).toBe('photo');
  });

  it('leaves extension-less names untouched', () => {
    expect(stripExtension('no-ext')).toBe('no-ext');
  });
});

describe('buildFilename', () => {
  it('fills tokens and zero-pads the index to the batch size', () => {
    const name = buildFilename('{slug}-{index}', {
      sourceName: 'Coffee Grinder.jpg',
      index: 3,
      total: 120,
      prefix: '',
      format: 'image/webp',
    });
    expect(name).toBe('coffee-grinder-003.webp');
  });

  it('applies an optional prefix', () => {
    const name = buildFilename('{slug}', {
      sourceName: 'mug.png',
      index: 1,
      total: 5,
      prefix: 'Shop',
      format: 'image/jpeg',
    });
    expect(name).toBe('shop-mug.jpg');
  });
});

describe('dedupeName', () => {
  it('passes through unique names', () => {
    expect(dedupeName('a.jpg', new Set())).toBe('a.jpg');
  });

  it('appends an incrementing suffix on collisions', () => {
    const used = new Set<string>();
    dedupeName('a.jpg', used);
    expect(dedupeName('a.jpg', used)).toBe('a-2.jpg');
    expect(dedupeName('a.jpg', used)).toBe('a-3.jpg');
  });
});
