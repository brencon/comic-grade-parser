/**
 * Comic grade creation and utilities.
 */

import type { ComicGrade, GradeDefinition } from './types';
import { GRADE_DEFINITIONS, GRADE_POINT_MAP } from './constants';

/**
 * Create a ComicGrade object from a grade definition
 */
export function createGrade(definition: GradeDefinition): ComicGrade {
  return {
    gradePoint: definition.gradePoint,
    gradeAbbreviation: definition.abbreviation,
    gradeDescription: definition.description,
  };
}

/**
 * Create a ComicGrade from a numeric grade point
 */
export function gradeFromPoint(point: number): ComicGrade | null {
  const info = GRADE_POINT_MAP[point];
  if (!info) {
    return null;
  }
  return {
    gradePoint: point,
    gradeAbbreviation: info.abbreviation,
    gradeDescription: info.description,
  };
}

/**
 * Parse a grade from text input.
 * Returns the first matching grade found.
 */
export function parseGradeFromText(text: string): ComicGrade | null {
  if (!text || typeof text !== 'string') {
    return null;
  }

  const trimmed = text.trim();
  if (trimmed === '') {
    return null;
  }

  // Try each grade definition in order
  for (const definition of GRADE_DEFINITIONS) {
    for (const pattern of definition.patterns) {
      if (pattern.test(trimmed)) {
        return createGrade(definition);
      }
    }
  }

  return null;
}

/**
 * Convert a ComicGrade to a plain object (for JSON serialization)
 */
export function gradeToObject(
  grade: ComicGrade
): Record<string, string | number> {
  return {
    gradePoint: grade.gradePoint,
    gradeAbbreviation: grade.gradeAbbreviation,
    gradeDescription: grade.gradeDescription,
  };
}

/**
 * Check if two grades are equal
 */
export function gradesEqual(a: ComicGrade, b: ComicGrade): boolean {
  return (
    a.gradePoint === b.gradePoint &&
    a.gradeAbbreviation === b.gradeAbbreviation &&
    a.gradeDescription === b.gradeDescription
  );
}

/**
 * Compare two grades (returns negative if a < b, positive if a > b, 0 if equal)
 */
export function compareGrades(a: ComicGrade, b: ComicGrade): number {
  return a.gradePoint - b.gradePoint;
}

/**
 * Check if a grade point is valid (0.5-10.0)
 */
export function isValidGradePoint(point: number): boolean {
  return point >= 0.5 && point <= 10.0;
}

/**
 * Get all valid grade points
 */
export function getAllGradePoints(): number[] {
  return Object.keys(GRADE_POINT_MAP)
    .map(Number)
    .sort((a, b) => b - a);
}

/**
 * Format a grade for display
 */
export function formatGrade(grade: ComicGrade): string {
  return `${grade.gradePoint} (${grade.gradeAbbreviation}) - ${grade.gradeDescription}`;
}
