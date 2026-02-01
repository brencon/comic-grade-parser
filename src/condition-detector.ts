/**
 * Raw vs slabbed condition detection
 */

import type { ConditionState } from './types.js';
import { RAW_PATTERNS, SLABBED_PATTERNS } from './constants.js';

/**
 * Result of condition detection with match details
 */
export interface ConditionDetectionResult {
  conditionState: ConditionState;
  matchedPatterns: string[];
  rawIndicators: number;
  slabbedIndicators: number;
}

/**
 * Detect if a comic is raw (ungraded)
 */
export function isRaw(text: string): boolean {
  if (!text || typeof text !== 'string') {
    return false;
  }

  for (const pattern of RAW_PATTERNS) {
    if (pattern.test(text)) {
      return true;
    }
  }

  return false;
}

/**
 * Detect if a comic is slabbed (professionally graded)
 */
export function isSlabbed(text: string): boolean {
  if (!text || typeof text !== 'string') {
    return false;
  }

  for (const pattern of SLABBED_PATTERNS) {
    if (pattern.test(text)) {
      return true;
    }
  }

  return false;
}

/**
 * Count raw indicators in text
 */
export function countRawIndicators(text: string): number {
  if (!text || typeof text !== 'string') {
    return 0;
  }

  let count = 0;
  for (const pattern of RAW_PATTERNS) {
    if (pattern.test(text)) {
      count++;
    }
  }
  return count;
}

/**
 * Count slabbed indicators in text
 */
export function countSlabbedIndicators(text: string): number {
  if (!text || typeof text !== 'string') {
    return 0;
  }

  let count = 0;
  for (const pattern of SLABBED_PATTERNS) {
    if (pattern.test(text)) {
      count++;
    }
  }
  return count;
}

/**
 * Get matched raw patterns for debugging
 */
export function getMatchedRawPatterns(text: string): string[] {
  if (!text || typeof text !== 'string') {
    return [];
  }

  const matched: string[] = [];
  for (const pattern of RAW_PATTERNS) {
    const match = pattern.exec(text);
    if (match) {
      matched.push(match[0]);
    }
  }
  return matched;
}

/**
 * Get matched slabbed patterns for debugging
 */
export function getMatchedSlabbedPatterns(text: string): string[] {
  if (!text || typeof text !== 'string') {
    return [];
  }

  const matched: string[] = [];
  for (const pattern of SLABBED_PATTERNS) {
    const match = pattern.exec(text);
    if (match) {
      matched.push(match[0]);
    }
  }
  return matched;
}

/**
 * Detect condition state from text
 * Uses a weighted approach when both raw and slabbed indicators are present
 */
export function detectConditionState(text: string): ConditionState {
  if (!text || typeof text !== 'string') {
    return 'unknown';
  }

  const rawCount = countRawIndicators(text);
  const slabbedCount = countSlabbedIndicators(text);

  // If explicitly marked as raw, it's raw
  if (rawCount > 0 && slabbedCount === 0) {
    return 'raw';
  }

  // If has slabbed indicators and no raw indicators, it's slabbed
  if (slabbedCount > 0 && rawCount === 0) {
    return 'slabbed';
  }

  // If both present, raw takes priority (explicit statement)
  // "CGC raw" or "raw before CGC" etc.
  if (rawCount > 0 && slabbedCount > 0) {
    return 'raw';
  }

  return 'unknown';
}

/**
 * Full condition detection with all details
 */
export function detectCondition(text: string): ConditionDetectionResult {
  const rawIndicators = countRawIndicators(text);
  const slabbedIndicators = countSlabbedIndicators(text);

  const matchedPatterns: string[] = [
    ...getMatchedRawPatterns(text).map((p) => `raw:${p}`),
    ...getMatchedSlabbedPatterns(text).map((p) => `slabbed:${p}`),
  ];

  return {
    conditionState: detectConditionState(text),
    matchedPatterns,
    rawIndicators,
    slabbedIndicators,
  };
}
