/**
 * CGC/CBCS label type detection
 */

import type { LabelType, GradingCompany } from './types.js';
import { LABEL_PATTERNS, GRADING_COMPANY_PATTERNS } from './constants.js';

/**
 * Result of label detection
 */
export interface LabelDetectionResult {
  labelType: LabelType;
  gradingCompany: GradingCompany;
  matchedPatterns: string[];
}

/**
 * Detect the label type from text
 */
export function detectLabelType(text: string): LabelType {
  if (!text || typeof text !== 'string') {
    return 'unknown';
  }

  // Check each label type in order of specificity
  // Signature series is very specific
  for (const pattern of LABEL_PATTERNS.signature) {
    if (pattern.test(text)) {
      return 'signature';
    }
  }

  // Qualified label
  for (const pattern of LABEL_PATTERNS.qualified) {
    if (pattern.test(text)) {
      return 'qualified';
    }
  }

  // Restored (check before conserved as it's more common)
  for (const pattern of LABEL_PATTERNS.restored) {
    if (pattern.test(text)) {
      return 'restored';
    }
  }

  // Conserved
  for (const pattern of LABEL_PATTERNS.conserved) {
    if (pattern.test(text)) {
      return 'conserved';
    }
  }

  // Universal (standard blue label) - check last as it's the default for graded comics
  for (const pattern of LABEL_PATTERNS.universal) {
    if (pattern.test(text)) {
      return 'universal';
    }
  }

  return 'unknown';
}

/**
 * Detect the grading company from text
 */
export function detectGradingCompany(text: string): GradingCompany {
  if (!text || typeof text !== 'string') {
    return 'unknown';
  }

  // Check each grading company
  for (const pattern of GRADING_COMPANY_PATTERNS.CGC) {
    if (pattern.test(text)) {
      return 'CGC';
    }
  }

  for (const pattern of GRADING_COMPANY_PATTERNS.CBCS) {
    if (pattern.test(text)) {
      return 'CBCS';
    }
  }

  for (const pattern of GRADING_COMPANY_PATTERNS.PGX) {
    if (pattern.test(text)) {
      return 'PGX';
    }
  }

  return 'unknown';
}

/**
 * Get all matched label patterns for debugging
 */
export function getMatchedLabelPatterns(text: string): string[] {
  if (!text || typeof text !== 'string') {
    return [];
  }

  const matched: string[] = [];

  // Check all label patterns
  for (const [labelType, patterns] of Object.entries(LABEL_PATTERNS)) {
    for (const pattern of patterns) {
      const match = pattern.exec(text);
      if (match) {
        matched.push(`${labelType}:${match[0]}`);
      }
    }
  }

  // Check all grading company patterns
  for (const [company, patterns] of Object.entries(GRADING_COMPANY_PATTERNS)) {
    for (const pattern of patterns) {
      const match = pattern.exec(text);
      if (match) {
        matched.push(`company:${company}:${match[0]}`);
      }
    }
  }

  return matched;
}

/**
 * Full label detection with all details
 */
export function detectLabel(text: string): LabelDetectionResult {
  return {
    labelType: detectLabelType(text),
    gradingCompany: detectGradingCompany(text),
    matchedPatterns: getMatchedLabelPatterns(text),
  };
}

/**
 * Check if text indicates a signature series comic
 */
export function isSignatureSeries(text: string): boolean {
  return detectLabelType(text) === 'signature';
}

/**
 * Check if text indicates a restored comic
 */
export function isRestored(text: string): boolean {
  const labelType = detectLabelType(text);
  return labelType === 'restored' || labelType === 'conserved';
}

/**
 * Check if text indicates a qualified label
 */
export function isQualified(text: string): boolean {
  return detectLabelType(text) === 'qualified';
}
