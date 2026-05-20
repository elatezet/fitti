import type { OutputFormat } from '../engine/types';

/** Lowercase, ASCII-folded, dash-separated slug. Falls back to "image". */
export function slugify(input: string): string {
  const slug = input
    .toLowerCase()
    .normalize('NFKD')
    // strip combining diacritical marks (U+0300–U+036F) left by NFKD
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return slug || 'image';
}

const EXTENSION: Record<OutputFormat, string> = {
  'image/jpeg': 'jpg',
  'image/webp': 'webp',
  'image/png': 'png',
};

export function extensionFor(format: OutputFormat): string {
  return EXTENSION[format];
}

/** Strip the extension from a filename. */
export function stripExtension(name: string): string {
  return name.replace(/\.[^./\\]+$/, '');
}

export interface FilenameOptions {
  sourceName: string;
  index: number;
  total: number;
  prefix: string;
  format: OutputFormat;
}

/**
 * Build an output filename from a template.
 * Supported tokens: `{slug}` `{index}` (zero-padded) `{n}` (raw number).
 * The slug slot is the deliberate hook for the later SEO/GEO keyword feature.
 */
export function buildFilename(template: string, opts: FilenameOptions): string {
  const slug = slugify(stripExtension(opts.sourceName));
  const pad = String(Math.max(1, opts.total)).length;
  const index = String(opts.index).padStart(pad, '0');

  let name = (template || '{slug}-{index}')
    .replace(/\{slug\}/g, slug)
    .replace(/\{index\}/g, index)
    .replace(/\{n\}/g, String(opts.index));

  name = slugify(name);
  if (opts.prefix.trim()) {
    name = `${slugify(opts.prefix)}-${name}`;
  }
  return `${name}.${extensionFor(opts.format)}`;
}

/** Ensure a filename is unique within a batch by appending a numeric suffix. */
export function dedupeName(name: string, used: Set<string>): string {
  if (!used.has(name)) {
    used.add(name);
    return name;
  }
  const dot = name.lastIndexOf('.');
  const base = dot >= 0 ? name.slice(0, dot) : name;
  const ext = dot >= 0 ? name.slice(dot) : '';
  let n = 2;
  let candidate = `${base}-${n}${ext}`;
  while (used.has(candidate)) {
    n += 1;
    candidate = `${base}-${n}${ext}`;
  }
  used.add(candidate);
  return candidate;
}
