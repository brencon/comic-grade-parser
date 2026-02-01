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
      expect(grade?.gradePoint).toBe(9.4);
      expect(grade?.gradeLetters).toBe('NM');
    });

    it('should parse 10.0 as GM', () => {
      const grade = parseNumericGrade('CGC 10.0');
      expect(grade?.gradePoint).toBe(10.0);
      expect(grade?.gradeLetters).toBe('GM');
    });

    it('should return null for no grade', () => {
      expect(parseNumericGrade('Spider-Man #300')).toBeNull();
    });

    it('should return null for empty/null input', () => {
      expect(parseNumericGrade('')).toBeNull();
      expect(parseNumericGrade(null as unknown as string)).toBeNull();
    });
  });

  describe('parseTextGrade', () => {
    it('should parse "Near Mint" as NM', () => {
      const grade = parseTextGrade('Near Mint condition');
      expect(grade?.gradePoint).toBe(9.4);
      expect(grade?.gradeLetters).toBe('NM');
    });

    it('should parse "VF+" as VF+', () => {
      const grade = parseTextGrade('Grade VF+');
      expect(grade?.gradePoint).toBe(8.5);
      expect(grade?.gradeLetters).toBe('VF+');
    });

    it('should parse "VF/NM" compound grade', () => {
      const grade = parseTextGrade('Condition VF/NM');
      expect(grade?.gradePoint).toBe(9.0);
      expect(grade?.gradeLetters).toBe('VF/NM');
    });

    it('should return null for no grade', () => {
      expect(parseTextGrade('Spider-Man #300')).toBeNull();
    });
  });

  describe('parseGrade', () => {
    it('should prefer numeric over text grade', () => {
      const grade = parseGrade('CGC 9.8 Near Mint');
      expect(grade?.gradePoint).toBe(9.8);
    });

    it('should fall back to text grade', () => {
      const grade = parseGrade('Near Mint condition');
      expect(grade?.gradePoint).toBe(9.4);
    });

    it('should return null for empty string', () => {
      expect(parseGrade('')).toBeNull();
    });
  });

  describe('findAllGrades', () => {
    it('should find multiple grades', () => {
      const grades = findAllGrades('Between 8.0 and 9.0');
      expect(grades.length).toBeGreaterThanOrEqual(2);
    });

    it('should return empty array for no grades', () => {
      expect(findAllGrades('Spider-Man #300')).toHaveLength(0);
    });

    it('should return empty array for empty/null', () => {
      expect(findAllGrades('')).toHaveLength(0);
      expect(findAllGrades(null as unknown as string)).toHaveLength(0);
    });
  });

  describe('gradeFromPoint', () => {
    it('should create grade from valid point', () => {
      const grade = gradeFromPoint(9.4);
      expect(grade?.gradeLetters).toBe('NM');
    });

    it('should return null for invalid point', () => {
      expect(gradeFromPoint(9.5)).toBeNull();
      expect(gradeFromPoint(11.0)).toBeNull();
    });
  });

  describe('gradeFromAbbreviation', () => {
    it('should create grade from abbreviation', () => {
      const grade = gradeFromAbbreviation('NM');
      expect(grade?.gradePoint).toBe(9.4);
    });

    it('should be case-insensitive', () => {
      expect(gradeFromAbbreviation('nm')?.gradePoint).toBe(9.4);
    });

    it('should return null for invalid abbreviation', () => {
      expect(gradeFromAbbreviation('XX')).toBeNull();
    });
  });

  describe('isValidGradePoint', () => {
    it('should return true for valid points', () => {
      expect(isValidGradePoint(9.4)).toBe(true);
      expect(isValidGradePoint(10.0)).toBe(true);
    });

    it('should return false for invalid points', () => {
      expect(isValidGradePoint(9.5)).toBe(false);
    });
  });

  describe('isValidAbbreviation', () => {
    it('should return true for valid abbreviations', () => {
      expect(isValidAbbreviation('NM')).toBe(true);
      expect(isValidAbbreviation('nm')).toBe(true);
    });

    it('should return false for invalid abbreviations', () => {
      expect(isValidAbbreviation('XX')).toBe(false);
    });
  });

  describe('compareGrades', () => {
    it('should compare grades correctly', () => {
      const a = { gradePoint: 8.0, gradeLetters: 'VF', gradeDescription: 'Very Fine' };
      const b = { gradePoint: 9.4, gradeLetters: 'NM', gradeDescription: 'Near Mint' };
      expect(compareGrades(a, b)).toBeLessThan(0);
      expect(compareGrades(b, a)).toBeGreaterThan(0);
    });
  });

  describe('gradesEqual', () => {
    it('should return true for equal grades', () => {
      const a = { gradePoint: 9.4, gradeLetters: 'NM', gradeDescription: 'Near Mint' };
      const b = { gradePoint: 9.4, gradeLetters: 'NM', gradeDescription: 'Near Mint' };
      expect(gradesEqual(a, b)).toBe(true);
    });

    it('should return false for different grades', () => {
      const a = { gradePoint: 9.4, gradeLetters: 'NM', gradeDescription: 'Near Mint' };
      const b = { gradePoint: 8.0, gradeLetters: 'VF', gradeDescription: 'Very Fine' };
      expect(gradesEqual(a, b)).toBe(false);
    });
  });
});
