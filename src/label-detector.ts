/**
 * CGC label type detection.
 */

import type { CGCLabelType } from './types';
import { LABEL_PATTERNS } from './constants';

/**
 * Detect CGC label type from text.
 * Returns 'Unknown' if no label type can be determined.
 */
export function detectLabelType(text: string): CGCLabelType {
  if (!text || typeof text !== 'string') {
    return 'Unknown';
  }

  const trimmed = text.trim();
  if (trimmed === '') {
    return 'Unknown';
  }

  // Check for specific label types in order of specificity
  // More specific labels first (Signature Series, Restored, etc.)
  // Universal last as it's the default for CGC

  // Check Signature Series first (yellow label)
  for (const pattern of LABEL_PATTERNS['Signature Series']) {
    if (pattern.test(trimmed)) {
      return 'Signature Series';
    }
  }

  // Check Restored (purple label)
  for (const pattern of LABEL_PATTERNS['Restored']) {
    if (pattern.test(trimmed)) {
      return 'Restored';
    }
  }

  // Check Qualified (green label)
  for (const pattern of LABEL_PATTERNS['Qualified']) {
    if (pattern.test(trimmed)) {
      return 'Qualified';
    }
  }

  // Check Conserved
  for (const pattern of LABEL_PATTERNS['Conserved']) {
    if (pattern.test(trimmed)) {
      return 'Conserved';
    }
  }

  // Check Universal (blue label) - default for CGC
  for (const pattern of LABEL_PATTERNS['Universal']) {
    if (pattern.test(trimmed)) {
      return 'Universal';
    }
  }

  return 'Unknown';
}

/**
 * Check if the text indicates a CGC graded comic
 */
export function isCGCGraded(text: string): boolean {
  if (!text || typeof text !== 'string') {
    return false;
  }
  return /\bCGC\b/i.test(text);
}

/**
 * Check if the text indicates a Signature Series comic
 */
export function isSignatureSeries(text: string): boolean {
  return detectLabelType(text) === 'Signature Series';
}

/**
 * Check if the text indicates a restored comic
 */
export function isRestored(text: string): boolean {
  return detectLabelType(text) === 'Restored';
}

/**
 * Extract restoration grade if present (e.g., "C-1", "C-2")
 */
export function extractRestorationGrade(text: string): string | null {
  if (!text || typeof text !== 'string') {
    return null;
  }

  const match = /\b(C-[1-5])\b/i.exec(text);
  return match ? match[1]!.toUpperCase() : null;
}
