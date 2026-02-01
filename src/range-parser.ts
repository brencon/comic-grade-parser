/**
 * Grade range parsing (e.g., "VF-NM" → 8.0-9.4)
 */

import type { ComicGrade, GradeRange } from './types';
import { ABBREVIATION_TO_GRADE, GRADE_POINT_MAP } from './constants';

const RANGE_PATTERNS = [
  /\b(\d+\.?\d*)\s*[-–—]\s*(\d+\.?\d*)\b/,
  /\b(GM|NM|VF|FN|VG|GD|FR|PR)\s*[-–—]\s*(GM|NM|VF|FN|VG|GD|FR|PR)\b/i,
  /\b(Gem\s+Mint|Near\s+Mint|Very\s+Fine|Fine|Very\s+Good|Good|Fair|Poor)\s*[-–—]\s*(Gem\s+Mint|Near\s+Mint|Very\s+Fine|Fine|Very\s+Good|Good|Fair|Poor)\b/i,
];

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

function createGradeFromValue(value: string): ComicGrade | null {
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
