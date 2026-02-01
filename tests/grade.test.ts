/**
 * Tests for grade module.
 */

import { describe, it, expect } from 'vitest';
import {
  createGrade,
  gradeFromPoint,
  parseGradeFromText,
  gradeToObject,
  gradesEqual,
  compareGrades,
  isValidGradePoint,
  getAllGradePoints,
  formatGrade,
} from '../src/grade';
import { GRADE_DEFINITIONS } from '../src/constants';

describe('grade module', () => {
  describe('createGrade', () => {
    it('should create a grade from a definition', () => {
      const definition = GRADE_DEFINITIONS[0]!;
      const grade = createGrade(definition);

      expect(grade.gradePoint).toBe(definition.gradePoint);
      expect(grade.gradeAbbreviation).toBe(definition.abbreviation);
      expect(grade.gradeDescription).toBe(definition.description);
    });
  });

  describe('gradeFromPoint', () => {
    it('should create grade from valid point', () => {
      const grade = gradeFromPoint(9.8);
      expect(grade).not.toBeNull();
      expect(grade?.gradePoint).toBe(9.8);
      expect(grade?.gradeAbbreviation).toBe('NM/M');
      expect(grade?.gradeDescription).toBe('Near Mint/Mint');
    });

    it('should return null for invalid point', () => {
      const grade = gradeFromPoint(9.7);
      expect(grade).toBeNull();
    });

    it('should handle all valid grade points', () => {
      const validPoints = [
        10.0, 9.9, 9.8, 9.6, 9.4, 9.2, 9.0, 8.5, 8.0, 7.5, 7.0, 6.5, 6.0, 5.5,
        5.0, 4.5, 4.0, 3.5, 3.0, 2.5, 2.0, 1.8, 1.5, 1.0, 0.5,
      ];

      for (const point of validPoints) {
        const grade = gradeFromPoint(point);
        expect(grade).not.toBeNull();
        expect(grade?.gradePoint).toBe(point);
      }
    });
  });

  describe('parseGradeFromText', () => {
    describe('numeric grades', () => {
      it('should parse CGC 9.8', () => {
        const grade = parseGradeFromText('CGC 9.8');
        expect(grade?.gradePoint).toBe(9.8);
      });

      it('should parse standalone numeric grades', () => {
        expect(parseGradeFromText('9.8')?.gradePoint).toBe(9.8);
        expect(parseGradeFromText('9.4')?.gradePoint).toBe(9.4);
        expect(parseGradeFromText('8.0')?.gradePoint).toBe(8.0);
        expect(parseGradeFromText('0.5')?.gradePoint).toBe(0.5);
      });

      it('should parse 10 as Gem Mint', () => {
        expect(parseGradeFromText('10')?.gradePoint).toBe(10.0);
        expect(parseGradeFromText('10.0')?.gradePoint).toBe(10.0);
      });
    });

    describe('abbreviation grades', () => {
      it('should parse NM variants', () => {
        expect(parseGradeFromText('NM+')?.gradePoint).toBe(9.6);
        expect(parseGradeFromText('NM')?.gradePoint).toBe(9.4);
        expect(parseGradeFromText('NM-')?.gradePoint).toBe(9.2);
      });

      it('should parse VF variants', () => {
        expect(parseGradeFromText('VF+')?.gradePoint).toBe(8.5);
        expect(parseGradeFromText('VF')?.gradePoint).toBe(8.0);
        expect(parseGradeFromText('VF-')?.gradePoint).toBe(7.5);
      });

      it('should parse compound grades', () => {
        expect(parseGradeFromText('NM/M')?.gradePoint).toBe(9.8);
        expect(parseGradeFromText('VF/NM')?.gradePoint).toBe(9.0);
        expect(parseGradeFromText('FN/VF')?.gradePoint).toBe(7.0);
        expect(parseGradeFromText('VG/FN')?.gradePoint).toBe(5.0);
        expect(parseGradeFromText('GD/VG')?.gradePoint).toBe(3.0);
        expect(parseGradeFromText('FR/GD')?.gradePoint).toBe(1.5);
      });

      it('should parse lower grade abbreviations', () => {
        expect(parseGradeFromText('FN+')?.gradePoint).toBe(6.5);
        expect(parseGradeFromText('FN')?.gradePoint).toBe(6.0);
        expect(parseGradeFromText('FN-')?.gradePoint).toBe(5.5);
        expect(parseGradeFromText('VG+')?.gradePoint).toBe(4.5);
        expect(parseGradeFromText('VG')?.gradePoint).toBe(4.0);
        expect(parseGradeFromText('VG-')?.gradePoint).toBe(3.5);
        expect(parseGradeFromText('GD+')?.gradePoint).toBe(2.5);
        expect(parseGradeFromText('GD')?.gradePoint).toBe(2.0);
        expect(parseGradeFromText('GD-')?.gradePoint).toBe(1.8);
        expect(parseGradeFromText('FR')?.gradePoint).toBe(1.0);
        expect(parseGradeFromText('PR')?.gradePoint).toBe(0.5);
      });

      it('should parse GM for Gem Mint', () => {
        expect(parseGradeFromText('GM')?.gradePoint).toBe(10.0);
      });
    });

    describe('full name grades', () => {
      it('should parse Near Mint variants', () => {
        expect(parseGradeFromText('Near Mint+')?.gradePoint).toBe(9.6);
        expect(parseGradeFromText('Near Mint')?.gradePoint).toBe(9.4);
        expect(parseGradeFromText('Near Mint-')?.gradePoint).toBe(9.2);
      });

      it('should parse Very Fine variants', () => {
        expect(parseGradeFromText('Very Fine+')?.gradePoint).toBe(8.5);
        expect(parseGradeFromText('Very Fine')?.gradePoint).toBe(8.0);
        expect(parseGradeFromText('Very Fine-')?.gradePoint).toBe(7.5);
      });

      it('should parse compound full names', () => {
        expect(parseGradeFromText('Near Mint/Mint')?.gradePoint).toBe(9.8);
        expect(parseGradeFromText('Very Fine/Near Mint')?.gradePoint).toBe(9.0);
        expect(parseGradeFromText('Fine/Very Fine')?.gradePoint).toBe(7.0);
        expect(parseGradeFromText('Very Good/Fine')?.gradePoint).toBe(5.0);
        expect(parseGradeFromText('Good/Very Good')?.gradePoint).toBe(3.0);
        expect(parseGradeFromText('Fair/Good')?.gradePoint).toBe(1.5);
      });

      it('should parse other full names', () => {
        expect(parseGradeFromText('Gem Mint')?.gradePoint).toBe(10.0);
        expect(parseGradeFromText('Fine+')?.gradePoint).toBe(6.5);
        expect(parseGradeFromText('Fine')?.gradePoint).toBe(6.0);
        expect(parseGradeFromText('Fine-')?.gradePoint).toBe(5.5);
        expect(parseGradeFromText('Very Good+')?.gradePoint).toBe(4.5);
        expect(parseGradeFromText('Very Good')?.gradePoint).toBe(4.0);
        expect(parseGradeFromText('Very Good-')?.gradePoint).toBe(3.5);
        expect(parseGradeFromText('Good+')?.gradePoint).toBe(2.5);
        expect(parseGradeFromText('Good')?.gradePoint).toBe(2.0);
        expect(parseGradeFromText('Good-')?.gradePoint).toBe(1.8);
        expect(parseGradeFromText('Fair')?.gradePoint).toBe(1.0);
        expect(parseGradeFromText('Poor')?.gradePoint).toBe(0.5);
      });
    });

    describe('case insensitivity', () => {
      it('should handle various cases', () => {
        expect(parseGradeFromText('nm+')?.gradePoint).toBe(9.6);
        expect(parseGradeFromText('NM+')?.gradePoint).toBe(9.6);
        expect(parseGradeFromText('Nm+')?.gradePoint).toBe(9.6);
        expect(parseGradeFromText('NEAR MINT')?.gradePoint).toBe(9.4);
        expect(parseGradeFromText('near mint')?.gradePoint).toBe(9.4);
      });
    });

    describe('edge cases', () => {
      it('should return null for empty input', () => {
        expect(parseGradeFromText('')).toBeNull();
        expect(parseGradeFromText('   ')).toBeNull();
      });

      it('should return null for null/undefined', () => {
        expect(parseGradeFromText(null as unknown as string)).toBeNull();
        expect(parseGradeFromText(undefined as unknown as string)).toBeNull();
      });

      it('should return null for non-string input', () => {
        expect(parseGradeFromText(123 as unknown as string)).toBeNull();
        expect(parseGradeFromText({} as unknown as string)).toBeNull();
      });

      it('should return null for text without grades', () => {
        expect(parseGradeFromText('Amazing Spider-Man #300')).toBeNull();
        expect(parseGradeFromText('Comic book for sale')).toBeNull();
      });

      it('should handle grades in context', () => {
        const grade = parseGradeFromText(
          'Amazing Spider-Man #300 CGC 9.8 White Pages'
        );
        expect(grade?.gradePoint).toBe(9.8);
      });

      it('should parse G/VG variant', () => {
        expect(parseGradeFromText('G/VG')?.gradePoint).toBe(3.0);
      });

      it('should parse FR/G variant', () => {
        expect(parseGradeFromText('FR/G')?.gradePoint).toBe(1.5);
      });

      it('should parse single letter variants', () => {
        expect(parseGradeFromText('F+')?.gradePoint).toBe(6.5);
        expect(parseGradeFromText('F-')?.gradePoint).toBe(5.5);
        expect(parseGradeFromText('G+')?.gradePoint).toBe(2.5);
        expect(parseGradeFromText('G-')?.gradePoint).toBe(1.8);
      });
    });
  });

  describe('gradeToObject', () => {
    it('should convert grade to plain object', () => {
      const grade = {
        gradePoint: 9.8,
        gradeAbbreviation: 'NM/M',
        gradeDescription: 'Near Mint/Mint',
      };
      const obj = gradeToObject(grade);

      expect(obj).toEqual({
        gradePoint: 9.8,
        gradeAbbreviation: 'NM/M',
        gradeDescription: 'Near Mint/Mint',
      });
    });
  });

  describe('gradesEqual', () => {
    it('should return true for equal grades', () => {
      const a = {
        gradePoint: 9.8,
        gradeAbbreviation: 'NM/M',
        gradeDescription: 'Near Mint/Mint',
      };
      const b = {
        gradePoint: 9.8,
        gradeAbbreviation: 'NM/M',
        gradeDescription: 'Near Mint/Mint',
      };
      expect(gradesEqual(a, b)).toBe(true);
    });

    it('should return false for different grades', () => {
      const a = {
        gradePoint: 9.8,
        gradeAbbreviation: 'NM/M',
        gradeDescription: 'Near Mint/Mint',
      };
      const b = {
        gradePoint: 9.4,
        gradeAbbreviation: 'NM',
        gradeDescription: 'Near Mint',
      };
      expect(gradesEqual(a, b)).toBe(false);
    });
  });

  describe('compareGrades', () => {
    it('should return negative when a < b', () => {
      const a = { gradePoint: 8.0, gradeAbbreviation: 'VF', gradeDescription: 'Very Fine' };
      const b = { gradePoint: 9.4, gradeAbbreviation: 'NM', gradeDescription: 'Near Mint' };
      expect(compareGrades(a, b)).toBeLessThan(0);
    });

    it('should return positive when a > b', () => {
      const a = { gradePoint: 9.4, gradeAbbreviation: 'NM', gradeDescription: 'Near Mint' };
      const b = { gradePoint: 8.0, gradeAbbreviation: 'VF', gradeDescription: 'Very Fine' };
      expect(compareGrades(a, b)).toBeGreaterThan(0);
    });

    it('should return 0 when equal', () => {
      const a = { gradePoint: 9.4, gradeAbbreviation: 'NM', gradeDescription: 'Near Mint' };
      const b = { gradePoint: 9.4, gradeAbbreviation: 'NM', gradeDescription: 'Near Mint' };
      expect(compareGrades(a, b)).toBe(0);
    });
  });

  describe('isValidGradePoint', () => {
    it('should return true for valid grade points', () => {
      expect(isValidGradePoint(9.8)).toBe(true);
      expect(isValidGradePoint(0.5)).toBe(true);
      expect(isValidGradePoint(10.0)).toBe(true);
      expect(isValidGradePoint(5.0)).toBe(true);
    });

    it('should return false for invalid grade points', () => {
      expect(isValidGradePoint(0)).toBe(false);
      expect(isValidGradePoint(0.4)).toBe(false);
      expect(isValidGradePoint(10.1)).toBe(false);
      expect(isValidGradePoint(-1)).toBe(false);
    });
  });

  describe('getAllGradePoints', () => {
    it('should return all grade points sorted descending', () => {
      const points = getAllGradePoints();
      expect(points[0]).toBe(10.0);
      expect(points[points.length - 1]).toBe(0.5);
      expect(points.length).toBe(25);

      // Verify descending order
      for (let i = 1; i < points.length; i++) {
        expect(points[i]).toBeLessThan(points[i - 1]!);
      }
    });
  });

  describe('formatGrade', () => {
    it('should format grade for display', () => {
      const grade = {
        gradePoint: 9.8,
        gradeAbbreviation: 'NM/M',
        gradeDescription: 'Near Mint/Mint',
      };
      expect(formatGrade(grade)).toBe('9.8 (NM/M) - Near Mint/Mint');
    });
  });
});
