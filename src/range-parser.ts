/**
 * Grade range parsing (e.g., "VG to FN", "4.0-6.0")
 */

import type { ComicGrade, GradeRange } from './types.js';
import { gradeFromAbbreviation, gradeFromPoint, parseGrade } from './grade.js';
import { ABBREVIATION_TO_GRADE } from './constants.js';

/**
 * Result of range parsing with match details
 */
export interface RangeParseResult {
  range: GradeRange | null;
  matchedPattern: string | null;
  lowText: string | null;
  highText: string | null;
}

/**
 * Patterns for detecting grade ranges
 */
const RANGE_PATTERNS: readonly { pattern: RegExp; type: 'text' | 'numeric' }[] = [
  // "VG to FN", "VG-to-FN", "VG - FN"
  { pattern: /\b([A-Z]{1,2}(?:[+-])?(?:\/[A-Z]{1,2})?)\s*(?:to|-)\s*([A-Z]{1,2}(?:[+-])?(?:\/[A-Z]{1,2})?)\b/i, type: 'text' },
  // "4.0-6.0", "4.0 to 6.0", "4.0 - 6.0"
  { pattern: /\b(\d+\.\d)\s*(?:to|-)\s*(\d+\.\d)\b/, type: 'numeric' },
  // "VG/FN range", "VG-FN range" (explicit range indicator)
  { pattern: /\b([A-Z]{1,2}(?:[+-])?)\s*[-\/]\s*([A-Z]{1,2}(?:[+-])?)\s+range\b/i, type: 'text' },
] as const;

/**
 * Parse a text abbreviation to a grade
 */
function parseTextAbbreviation(text: string): ComicGrade | null {
  const upper = text.toUpperCase().trim();
  
  // Try direct lookup first
  const grade = gradeFromAbbreviation(upper);
  if (grade) {
    return grade;
  }
  
  // Try parsing as compound grade (e.g., "VF/NM")
  if (upper.includes('/')) {
    return gradeFromAbbreviation(upper);
  }
  
  return null;
}

/**
 * Parse a numeric grade string to a grade
 */
function parseNumericValue(text: string): ComicGrade | null {
  const value = parseFloat(text);
  if (isNaN(value)) {
    return null;
  }
  return gradeFromPoint(value);
}

/**
 * Detect and parse grade ranges from text
 */
export function parseRange(text: string): GradeRange | null {
  if (!text || typeof text !== 'string') {
    return null;
  }

  for (const { pattern, type } of RANGE_PATTERNS) {
    const match = pattern.exec(text);
    if (match && match[1] && match[2]) {
      let lowGrade: ComicGrade | null;
      let highGrade: ComicGrade | null;

      if (type === 'numeric') {
        lowGrade = parseNumericValue(match[1]);
        highGrade = parseNumericValue(match[2]);
      } else {
        lowGrade = parseTextAbbreviation(match[1]);
        highGrade = parseTextAbbreviation(match[2]);
      }

      if (lowGrade && highGrade) {
        // Ensure low <= high
        if (lowGrade.gradePoint > highGrade.gradePoint) {
          [lowGrade, highGrade] = [highGrade, lowGrade];
        }

        return {
          low: lowGrade,
          high: highGrade,
        };
      }
    }
  }

  return null;
}

/**
 * Parse range with full details
 */
export function parseRangeWithDetails(text: string): RangeParseResult {
  if (!text || typeof text !== 'string') {
    return {
      range: null,
      matchedPattern: null,
      lowText: null,
      highText: null,
    };
  }

  for (const { pattern, type } of RANGE_PATTERNS) {
    const match = pattern.exec(text);
    if (match && match[1] && match[2]) {
      let lowGrade: ComicGrade | null;
      let highGrade: ComicGrade | null;

      if (type === 'numeric') {
        lowGrade = parseNumericValue(match[1]);
        highGrade = parseNumericValue(match[2]);
      } else {
        lowGrade = parseTextAbbreviation(match[1]);
        highGrade = parseTextAbbreviation(match[2]);
      }

      if (lowGrade && highGrade) {
        // Ensure low <= high
        const swapped = lowGrade.gradePoint > highGrade.gradePoint;
        if (swapped) {
          [lowGrade, highGrade] = [highGrade, lowGrade];
        }

        return {
          range: { low: lowGrade, high: highGrade },
          matchedPattern: match[0],
          lowText: swapped ? match[2] : match[1],
          highText: swapped ? match[1] : match[2],
        };
      }
    }
  }

  return {
    range: null,
    matchedPattern: null,
    lowText: null,
    highText: null,
  };
}

/**
 * Check if text contains a grade range
 */
export function hasRange(text: string): boolean {
  return parseRange(text) !== null;
}

/**
 * Get the midpoint grade of a range
 */
export function getRangeMidpoint(range: GradeRange): number {
  return (range.low.gradePoint + range.high.gradePoint) / 2;
}

/**
 * Get the spread of a range (difference between high and low)
 */
export function getRangeSpread(range: GradeRange): number {
  return range.high.gradePoint - range.low.gradePoint;
}

/**
 * Check if a grade falls within a range
 */
export function isGradeInRange(grade: ComicGrade, range: GradeRange): boolean {
  return grade.gradePoint >= range.low.gradePoint && grade.gradePoint <= range.high.gradePoint;
}

/**
 * Create a range from two grade points
 */
export function createRange(lowPoint: number, highPoint: number): GradeRange | null {
  const lowGrade = gradeFromPoint(Math.min(lowPoint, highPoint));
  const highGrade = gradeFromPoint(Math.max(lowPoint, highPoint));

  if (!lowGrade || !highGrade) {
    return null;
  }

  return { low: lowGrade, high: highGrade };
}

/**
 * Create a range from two abbreviations
 */
export function createRangeFromAbbreviations(lowAbbr: string, highAbbr: string): GradeRange | null {
  const lowGrade = gradeFromAbbreviation(lowAbbr);
  const highGrade = gradeFromAbbreviation(highAbbr);

  if (!lowGrade || !highGrade) {
    return null;
  }

  // Ensure low <= high
  if (lowGrade.gradePoint > highGrade.gradePoint) {
    return { low: highGrade, high: lowGrade };
  }

  return { low: lowGrade, high: highGrade };
}
