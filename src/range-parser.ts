/**
 * Grade range parsing (e.g., "VF-NM" → 8.0-9.4)
 */

import type { ComicGrade, GradeRange } from './types';
import { ABBREVIATION_TO_GRADE, GRADE_POINT_MAP } from './constants';

/**
 * Pattern to match grade ranges with hyphen separator.
 * Matches patterns like "VF-NM", "VG - FN", "4.0-6.0", etc.
 * Excludes patterns that are single grades with +/- modifiers.
 */
const RANGE_PATTERNS = [
  // Numeric ranges: "4.0-6.0", "8.0 - 9.4"
  /\b(\d+\.?\d*)\s*[-–—]\s*(\d+\.?\d*)\b/,
  // Abbreviation ranges: "VF-NM", "VG - FN"
  /\b(GM|NM|VF|FN|VG|GD|FR|PR)\s*[-–—]\s*(GM|NM|VF|FN|VG|GD|FR|PR)\b/i,
  // Full name ranges: "Very Fine-Near Mint", "Good - Very Good"
  /\b(Gem\s+Mint|Near\s+Mint|Very\s+Fine|Fine|Very\s+Good|Good|Fair|Poor)\s*[-–—]\s*(Gem\s+Mint|Near\s+Mint|Very\s+Fine|Fine|Very\s+Good|Good|Fair|Poor)\b/i,
];

/**
 * Map full grade names to abbreviations
 */
const FULL_NAME_TO_ABBREV: Record<string, string> = {
  'gem mint': 'GM',
  'near mint': 'NM',
  'very fine': 'VF',
  fine: 'FN',
  'very good': 'VG',
  good: 'GD',
  fair: 'FR',
  poor: 'PR',
};

/**
 * Create a ComicGrade from abbreviation or grade point
 */
function createGradeFromValue(value: string): ComicGrade | null {
  // Try as numeric grade first
  const numValue = parseFloat(value);
  if (!isNaN(numValue)) {
    const info = GRADE_POINT_MAP[numValue];
    if (info) {
      return {
        gradePoint: numValue,
        gradeAbbreviation: info.abbreviation,
        gradeDescription: info.description,
      };
    }
    return null;
  }

  // Try as abbreviation
  const abbrevUpper = value.toUpperCase();
  const gradePoint = ABBREVIATION_TO_GRADE[abbrevUpper];
  if (gradePoint !== undefined) {
    const info = GRADE_POINT_MAP[gradePoint];
    if (info) {
      return {
        gradePoint,
        gradeAbbreviation: info.abbreviation,
        gradeDescription: info.description,
      };
    }
  }

  // Try as full name
  const normalized = value.toLowerCase().replace(/\s+/g, ' ').trim();
  const abbrev = FULL_NAME_TO_ABBREV[normalized];
  if (abbrev) {
    const gradePointFromName = ABBREVIATION_TO_GRADE[abbrev];
    if (gradePointFromName !== undefined) {
      const info = GRADE_POINT_MAP[gradePointFromName];
      if (info) {
        return {
          gradePoint: gradePointFromName,
          gradeAbbreviation: info.abbreviation,
          gradeDescription: info.description,
        };
      }
    }
  }

  return null;
}

/**
 * Parse a grade range from text.
 * Returns null if no valid range is found.
 */
export function parseGradeRange(text: string): GradeRange | null {
  if (!text || typeof text !== 'string') {
    return null;
  }

  const trimmed = text.trim();
  if (trimmed === '') {
    return null;
  }

  for (const pattern of RANGE_PATTERNS) {
    const match = pattern.exec(trimmed);
    if (match && match[1] && match[2]) {
      const lowGrade = createGradeFromValue(match[1]);
      const highGrade = createGradeFromValue(match[2]);

      if (lowGrade && highGrade) {
        // Ensure low is actually lower than high
        const [actualLow, actualHigh] =
          lowGrade.gradePoint <= highGrade.gradePoint
            ? [lowGrade, highGrade]
            : [highGrade, lowGrade];

        return {
          low: actualLow,
          high: actualHigh,
          originalText: match[0],
        };
      }
    }
  }

  return null;
}

/**
 * Check if text contains a grade range
 */
export function hasGradeRange(text: string): boolean {
  return parseGradeRange(text) !== null;
}

/**
 * Get the midpoint grade of a range
 */
export function getRangeMidpoint(range: GradeRange): number {
  return (range.low.gradePoint + range.high.gradePoint) / 2;
}

/**
 * Check if a grade point falls within a range
 */
export function isGradeInRange(gradePoint: number, range: GradeRange): boolean {
  return gradePoint >= range.low.gradePoint && gradePoint <= range.high.gradePoint;
}
