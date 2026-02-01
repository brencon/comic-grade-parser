/**
 * Raw vs slabbed comic condition detection.
 */

import type { ComicCondition } from './types';
import { CONDITION_PATTERNS } from './constants';

/**
 * Detect whether a comic is raw or slabbed from text.
 * Returns 'unknown' if condition cannot be determined.
 */
export function detectCondition(text: string): ComicCondition {
  if (!text || typeof text !== 'string') {
    return 'unknown';
  }

  const trimmed = text.trim();
  if (trimmed === '') {
    return 'unknown';
  }

  // Check for explicit raw indicators first (they override slabbed context)
  for (const pattern of CONDITION_PATTERNS.raw) {
    if (pattern.test(trimmed)) {
      return 'raw';
    }
  }

  // Check for slabbed indicators
  for (const pattern of CONDITION_PATTERNS.slabbed) {
    if (pattern.test(trimmed)) {
      return 'slabbed';
    }
  }

  return 'unknown';
}

/**
 * Check if the text indicates a slabbed comic
 */
export function isSlabbed(text: string): boolean {
  return detectCondition(text) === 'slabbed';
}

/**
 * Check if the text indicates a raw comic
 */
export function isRaw(text: string): boolean {
  return detectCondition(text) === 'raw';
}

/**
 * Detect which grading company encapsulated the comic
 */
export function detectGradingCompany(
  text: string
): 'CGC' | 'CBCS' | 'PGX' | null {
  if (!text || typeof text !== 'string') {
    return null;
  }

  if (/\bCGC\b/i.test(text)) {
    return 'CGC';
  }
  if (/\bCBCS\b/i.test(text)) {
    return 'CBCS';
  }
  if (/\bPGX\b/i.test(text)) {
    return 'PGX';
  }

  return null;
}
