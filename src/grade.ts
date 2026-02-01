/**
 * Core grade parsing functionality
 */

import type { ComicGrade, GradeDefinition } from './types.js';
import { GRADE_SCALE, TEXT_GRADE_PATTERNS, ABBREVIATION_TO_GRADE, GRADE_TO_ABBREVIATION, GRADE_BOUNDS } from './constants.js';

/**
 * Result of pattern matching with position info
 */
interface MatchResult {
  grade: ComicGrade;
  pattern: string;
  position: number;
}

/**
 * Parse a numeric grade string (e.g., "9.4", "10.0")
 */
export function parseNumericGrade(text: string): ComicGrade | null {
  for (const gradeDef of GRADE_SCALE) {
    for (const pattern of gradeDef.patterns) {
      const match = pattern.exec(text);
      if (match) {
        return {
          gradePoint: gradeDef.gradePoint,
          gradeLetters: gradeDef.abbreviation,
          gradeDescription: gradeDef.description,
        };
      }
    }
  }
  return null;
}

/**
 * Parse a text-based grade (e.g., "Near Mint", "VF+")
 */
export function parseTextGrade(text: string): ComicGrade | null {
  for (const gradeDef of TEXT_GRADE_PATTERNS) {
    for (const pattern of gradeDef.patterns) {
      const match = pattern.exec(text);
      if (match) {
        return {
          gradePoint: gradeDef.gradePoint,
          gradeLetters: gradeDef.abbreviation,
          gradeDescription: gradeDef.description,
        };
      }
    }
  }
  return null;
}

/**
 * Parse any grade from text (numeric or text-based)
 * Returns the first match found
 */
export function parseGrade(text: string): ComicGrade | null {
  if (!text || typeof text !== 'string') {
    return null;
  }

  // Try numeric grades first (more specific)
  const numericGrade = parseNumericGrade(text);
  if (numericGrade) {
    return numericGrade;
  }

  // Fall back to text-based grades
  return parseTextGrade(text);
}

/**
 * Find all grade matches in text with their positions
 */
export function findAllGrades(text: string): MatchResult[] {
  if (!text || typeof text !== 'string') {
    return [];
  }

  const results: MatchResult[] = [];
  const allPatterns: GradeDefinition[] = [...GRADE_SCALE, ...TEXT_GRADE_PATTERNS];

  for (const gradeDef of allPatterns) {
    for (const pattern of gradeDef.patterns) {
      // Create a new regex with global flag for finding all matches
      const globalPattern = new RegExp(pattern.source, pattern.flags.includes('g') ? pattern.flags : pattern.flags + 'g');
      let match: RegExpExecArray | null;

      while ((match = globalPattern.exec(text)) !== null) {
        results.push({
          grade: {
            gradePoint: gradeDef.gradePoint,
            gradeLetters: gradeDef.abbreviation,
            gradeDescription: gradeDef.description,
          },
          pattern: match[0],
          position: match.index,
        });
      }
    }
  }

  // Sort by position and remove duplicates at same position
  results.sort((a, b) => a.position - b.position);

  // Remove duplicates (keep first match at each position)
  const seen = new Set<number>();
  return results.filter((result) => {
    if (seen.has(result.position)) {
      return false;
    }
    seen.add(result.position);
    return true;
  });
}

/**
 * Create a ComicGrade from a grade point value
 */
export function gradeFromPoint(gradePoint: number): ComicGrade | null {
  if (gradePoint < GRADE_BOUNDS.MIN || gradePoint > GRADE_BOUNDS.MAX) {
    return null;
  }

  const abbreviation = GRADE_TO_ABBREVIATION.get(gradePoint);
  if (!abbreviation) {
    return null;
  }

  // Find the full definition
  const allDefs = [...GRADE_SCALE, ...TEXT_GRADE_PATTERNS];
  const def = allDefs.find((d) => d.gradePoint === gradePoint);

  if (!def) {
    return null;
  }

  return {
    gradePoint: def.gradePoint,
    gradeLetters: def.abbreviation,
    gradeDescription: def.description,
  };
}

/**
 * Create a ComicGrade from an abbreviation (e.g., "VF+")
 */
export function gradeFromAbbreviation(abbreviation: string): ComicGrade | null {
  const upperAbbr = abbreviation.toUpperCase();
  const gradePoint = ABBREVIATION_TO_GRADE.get(upperAbbr);

  if (gradePoint === undefined) {
    return null;
  }

  return gradeFromPoint(gradePoint);
}

/**
 * Check if a grade point is valid
 */
export function isValidGradePoint(gradePoint: number): boolean {
  return GRADE_TO_ABBREVIATION.has(gradePoint);
}

/**
 * Check if an abbreviation is valid
 */
export function isValidAbbreviation(abbreviation: string): boolean {
  return ABBREVIATION_TO_GRADE.has(abbreviation.toUpperCase());
}

/**
 * Compare two grades
 * Returns negative if a < b, positive if a > b, 0 if equal
 */
export function compareGrades(a: ComicGrade, b: ComicGrade): number {
  return a.gradePoint - b.gradePoint;
}

/**
 * Check if two grades are equal
 */
export function gradesEqual(a: ComicGrade, b: ComicGrade): boolean {
  return (
    a.gradePoint === b.gradePoint &&
    a.gradeLetters === b.gradeLetters &&
    a.gradeDescription === b.gradeDescription
  );
}
