/**
 * Tests for grade.ts
 */

import { describe, it, expect } from 'vitest';
import {
  parseGrade,
  parseNumericGrade,
  parseTextGrade,
  findAllGrades,
  gradeFromPoint,
  gradeFromAbbreviation,
  isValidGradePoint,
  isValidAbbreviation,
  compareGrades,
  gradesEqual,
} from '../src/grade.js';

describe('grade', () => {
  describe('parseNumericGrade', () => {
    it('should parse 9.4 as NM', () => {
      const grade = parseNumericGrade('CGC 9.4');
      expect(grade).not.toBeNull();
      expect(grade?.gradePoint).toBe(9.4);
      expect(grade?.gradeLetters).toBe('NM');
    });

    it('should parse 10.0 as GM', () => {
      const grade = parseNumericGrade('CGC 10.0 Gem Mint');
      expect(grade).not.toBeNull();
      expect(grade?.gradePoint).toBe(10.0);
      expect(grade?.gradeLetters).toBe('GM');
    });

    it('should parse 0.5 as PR', () => {
      const grade = parseNumericGrade('Grade: 0.5');
      expect(grade).not.toBeNull();
      expect(grade?.gradePoint).toBe(0.5);
      expect(grade?.gradeLetters).toBe('PR');
    });

    it('should return null for no grade', () => {
      const grade = parseNumericGrade('Amazing Spider-Man #300');
      expect(grade).toBeNull();
    });

    it('should not match partial numbers', () => {
      const grade = parseNumericGrade('Issue 94');
      expect(grade).toBeNull();
    });
  });

  describe('parseTextGrade', () => {
    it('should parse "Near Mint" as NM', () => {
      const grade = parseTextGrade('Condition: Near Mint');
      expect(grade).not.toBeNull();
      expect(grade?.gradePoint).toBe(9.4);
      expect(grade?.gradeLetters).toBe('NM');
    });

    it('should parse "VF+" as VF+', () => {
      const grade = parseTextGrade('Grade VF+');
      expect(grade).not.toBeNull();
      expect(grade?.gradePoint).toBe(8.5);
      expect(grade?.gradeLetters).toBe('VF+');
    });

    it('should parse "VF/NM" compound grade', () => {
      const grade = parseTextGrade('Condition VF/NM');
      expect(grade).not.toBeNull();
      expect(grade?.gradePoint).toBe(9.0);
      expect(grade?.gradeLetters).toBe('VF/NM');
    });

    it('should parse case-insensitively', () => {
      const grade1 = parseTextGrade('near mint');
      const grade2 = parseTextGrade('NEAR MINT');
      expect(grade1).not.toBeNull();
      expect(grade2).not.toBeNull();
      expect(grade1?.gradePoint).toBe(grade2?.gradePoint);
    });

    it('should return null for no grade', () => {
      const grade = parseTextGrade('Amazing Spider-Man #300');
      expect(grade).toBeNull();
    });
  });

  describe('parseGrade', () => {
    it('should prefer numeric over text grade', () => {
      const grade = parseGrade('CGC 9.8 Near Mint/Mint');
      expect(grade).not.toBeNull();
      expect(grade?.gradePoint).toBe(9.8);
    });

    it('should fall back to text grade', () => {
      const grade = parseGrade('Condition: Near Mint');
      expect(grade).not.toBeNull();
      expect(grade?.gradePoint).toBe(9.4);
    });

    it('should return null for empty string', () => {
      expect(parseGrade('')).toBeNull();
    });

    it('should return null for null/undefined', () => {
      expect(parseGrade(null as unknown as string)).toBeNull();
      expect(parseGrade(undefined as unknown as string)).toBeNull();
    });

    it('should parse all standard numeric grades', () => {
      const grades = [
        { text: '10.0', expected: 10.0 },
        { text: '9.9', expected: 9.9 },
        { text: '9.8', expected: 9.8 },
        { text: '9.6', expected: 9.6 },
        { text: '9.4', expected: 9.4 },
        { text: '9.2', expected: 9.2 },
        { text: '9.0', expected: 9.0 },
        { text: '8.5', expected: 8.5 },
        { text: '8.0', expected: 8.0 },
        { text: '7.5', expected: 7.5 },
        { text: '7.0', expected: 7.0 },
        { text: '6.5', expected: 6.5 },
        { text: '6.0', expected: 6.0 },
        { text: '5.5', expected: 5.5 },
        { text: '5.0', expected: 5.0 },
        { text: '4.5', expected: 4.5 },
        { text: '4.0', expected: 4.0 },
        { text: '3.5', expected: 3.5 },
        { text: '3.0', expected: 3.0 },
        { text: '2.5', expected: 2.5 },
        { text: '2.0', expected: 2.0 },
        { text: '1.8', expected: 1.8 },
        { text: '1.5', expected: 1.5 },
        { text: '1.0', expected: 1.0 },
        { text: '0.5', expected: 0.5 },
      ];

      for (const { text, expected } of grades) {
        const grade = parseGrade(`Grade: ${text}`);
        expect(grade?.gradePoint).toBe(expected);
      }
    });
  });

  describe('findAllGrades', () => {
    it('should find multiple grades in text', () => {
      const grades = findAllGrades('This comic is between 8.0 and 9.0');
      expect(grades.length).toBeGreaterThanOrEqual(2);
    });

    it('should return empty array for no grades', () => {
      const grades = findAllGrades('Amazing Spider-Man #300');
      expect(grades).toHaveLength(0);
    });

    it('should return empty array for empty string', () => {
      expect(findAllGrades('')).toHaveLength(0);
    });

    it('should return empty array for null/undefined', () => {
      expect(findAllGrades(null as unknown as string)).toHaveLength(0);
      expect(findAllGrades(undefined as unknown as string)).toHaveLength(0);
    });

    it('should include position information', () => {
      const results = findAllGrades('CGC 9.4 comic');
      expect(results.length).toBeGreaterThan(0);
      expect(results[0]).toHaveProperty('position');
      expect(results[0]).toHaveProperty('pattern');
    });
  });

  describe('gradeFromPoint', () => {
    it('should create grade from valid point', () => {
      const grade = gradeFromPoint(9.4);
      expect(grade).not.toBeNull();
      expect(grade?.gradeLetters).toBe('NM');
      expect(grade?.gradeDescription).toBe('Near Mint');
    });

    it('should return null for invalid point', () => {
      expect(gradeFromPoint(9.5)).toBeNull();
      expect(gradeFromPoint(11.0)).toBeNull();
      expect(gradeFromPoint(-1.0)).toBeNull();
    });

    it('should handle boundary values', () => {
      expect(gradeFromPoint(10.0)?.gradeLetters).toBe('GM');
      expect(gradeFromPoint(0.5)?.gradeLetters).toBe('PR');
    });
  });

  describe('gradeFromAbbreviation', () => {
    it('should create grade from valid abbreviation', () => {
      const grade = gradeFromAbbreviation('NM');
      expect(grade).not.toBeNull();
      expect(grade?.gradePoint).toBe(9.4);
    });

    it('should be case-insensitive', () => {
      const grade1 = gradeFromAbbreviation('nm');
      const grade2 = gradeFromAbbreviation('NM');
      expect(grade1?.gradePoint).toBe(grade2?.gradePoint);
    });

    it('should return null for invalid abbreviation', () => {
      expect(gradeFromAbbreviation('XX')).toBeNull();
      expect(gradeFromAbbreviation('')).toBeNull();
    });

    it('should handle compound grades', () => {
      expect(gradeFromAbbreviation('VF/NM')?.gradePoint).toBe(9.0);
      expect(gradeFromAbbreviation('NM/M')?.gradePoint).toBe(9.8);
    });

    it('should handle plus/minus grades', () => {
      expect(gradeFromAbbreviation('NM+')?.gradePoint).toBe(9.6);
      expect(gradeFromAbbreviation('NM-')?.gradePoint).toBe(9.2);
      expect(gradeFromAbbreviation('VF+')?.gradePoint).toBe(8.5);
      expect(gradeFromAbbreviation('VF-')?.gradePoint).toBe(7.5);
    });
  });

  describe('isValidGradePoint', () => {
    it('should return true for valid points', () => {
      expect(isValidGradePoint(9.4)).toBe(true);
      expect(isValidGradePoint(10.0)).toBe(true);
      expect(isValidGradePoint(0.5)).toBe(true);
    });

    it('should return false for invalid points', () => {
      expect(isValidGradePoint(9.5)).toBe(false);
      expect(isValidGradePoint(11.0)).toBe(false);
      expect(isValidGradePoint(-1.0)).toBe(false);
    });
  });

  describe('isValidAbbreviation', () => {
    it('should return true for valid abbreviations', () => {
      expect(isValidAbbreviation('NM')).toBe(true);
      expect(isValidAbbreviation('VF')).toBe(true);
      expect(isValidAbbreviation('GM')).toBe(true);
    });

    it('should be case-insensitive', () => {
      expect(isValidAbbreviation('nm')).toBe(true);
      expect(isValidAbbreviation('Nm')).toBe(true);
    });

    it('should return false for invalid abbreviations', () => {
      expect(isValidAbbreviation('XX')).toBe(false);
      expect(isValidAbbreviation('')).toBe(false);
    });
  });

  describe('compareGrades', () => {
    it('should return negative when a < b', () => {
      const a = { gradePoint: 8.0, gradeLetters: 'VF', gradeDescription: 'Very Fine' };
      const b = { gradePoint: 9.4, gradeLetters: 'NM', gradeDescription: 'Near Mint' };
      expect(compareGrades(a, b)).toBeLessThan(0);
    });

    it('should return positive when a > b', () => {
      const a = { gradePoint: 9.4, gradeLetters: 'NM', gradeDescription: 'Near Mint' };
      const b = { gradePoint: 8.0, gradeLetters: 'VF', gradeDescription: 'Very Fine' };
      expect(compareGrades(a, b)).toBeGreaterThan(0);
    });

    it('should return 0 when equal', () => {
      const a = { gradePoint: 9.4, gradeLetters: 'NM', gradeDescription: 'Near Mint' };
      const b = { gradePoint: 9.4, gradeLetters: 'NM', gradeDescription: 'Near Mint' };
      expect(compareGrades(a, b)).toBe(0);
    });
  });

  describe('gradesEqual', () => {
    it('should return true for equal grades', () => {
      const a = { gradePoint: 9.4, gradeLetters: 'NM', gradeDescription: 'Near Mint' };
      const b = { gradePoint: 9.4, gradeLetters: 'NM', gradeDescription: 'Near Mint' };
      expect(gradesEqual(a, b)).toBe(true);
    });

    it('should return false for different grade points', () => {
      const a = { gradePoint: 9.4, gradeLetters: 'NM', gradeDescription: 'Near Mint' };
      const b = { gradePoint: 9.2, gradeLetters: 'NM-', gradeDescription: 'Near Mint-' };
      expect(gradesEqual(a, b)).toBe(false);
    });

    it('should return false for different letters', () => {
      const a = { gradePoint: 9.4, gradeLetters: 'NM', gradeDescription: 'Near Mint' };
      const b = { gradePoint: 9.4, gradeLetters: 'XX', gradeDescription: 'Near Mint' };
      expect(gradesEqual(a, b)).toBe(false);
    });

    it('should return false for different descriptions', () => {
      const a = { gradePoint: 9.4, gradeLetters: 'NM', gradeDescription: 'Near Mint' };
      const b = { gradePoint: 9.4, gradeLetters: 'NM', gradeDescription: 'Different' };
      expect(gradesEqual(a, b)).toBe(false);
    });
  });
});
