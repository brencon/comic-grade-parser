/**
 * Tests for range-parser.ts
 */

import { describe, it, expect } from 'vitest';
import {
  parseRange,
  parseRangeWithDetails,
  hasRange,
  getRangeMidpoint,
  getRangeSpread,
  isGradeInRange,
  createRange,
  createRangeFromAbbreviations,
} from '../src/range-parser.js';
import { gradeFromPoint } from '../src/grade.js';

describe('range-parser', () => {
  describe('parseRange', () => {
    it('should parse numeric ranges', () => {
      const range = parseRange('8.0-9.4');
      expect(range).not.toBeNull();
      expect(range?.low.gradePoint).toBe(8.0);
      expect(range?.high.gradePoint).toBe(9.4);
    });

    it('should parse VG to FN range', () => {
      const range = parseRange('VG to FN');
      expect(range).not.toBeNull();
      expect(range?.low.gradePoint).toBe(4.0);
      expect(range?.high.gradePoint).toBe(6.0);
    });

    it('should handle reversed ranges', () => {
      const range = parseRange('9.4-8.0');
      expect(range?.low.gradePoint).toBe(8.0);
      expect(range?.high.gradePoint).toBe(9.4);
    });

    it('should return null for no range', () => {
      expect(parseRange('Spider-Man #300')).toBeNull();
    });

    it('should return null for empty/null', () => {
      expect(parseRange('')).toBeNull();
      expect(parseRange(null as unknown as string)).toBeNull();
    });
  });

  describe('parseRangeWithDetails', () => {
    it('should return details with range', () => {
      const result = parseRangeWithDetails('8.0-9.4');
      expect(result.range).not.toBeNull();
      expect(result.matchedPattern).not.toBeNull();
    });

    it('should return null fields for no match', () => {
      const result = parseRangeWithDetails('Spider-Man');
      expect(result.range).toBeNull();
      expect(result.matchedPattern).toBeNull();
    });
  });

  describe('hasRange', () => {
    it('should return true for valid ranges', () => {
      expect(hasRange('8.0-9.4')).toBe(true);
      expect(hasRange('VG to FN')).toBe(true);
    });

    it('should return false for no ranges', () => {
      expect(hasRange('Spider-Man #300')).toBe(false);
    });
  });

  describe('getRangeMidpoint', () => {
    it('should calculate midpoint', () => {
      const range = parseRange('8.0-9.4');
      expect(getRangeMidpoint(range!)).toBe(8.7);
    });
  });

  describe('getRangeSpread', () => {
    it('should calculate spread', () => {
      const range = parseRange('8.0-9.4');
      expect(getRangeSpread(range!)).toBeCloseTo(1.4);
    });
  });

  describe('isGradeInRange', () => {
    it('should return true for grades in range', () => {
      const range = parseRange('8.0-9.4');
      const grade = gradeFromPoint(9.0);
      expect(isGradeInRange(grade!, range!)).toBe(true);
    });

    it('should return false for grades outside range', () => {
      const range = parseRange('8.0-9.4');
      const grade = gradeFromPoint(6.0);
      expect(isGradeInRange(grade!, range!)).toBe(false);
    });
  });

  describe('createRange', () => {
    it('should create range from points', () => {
      const range = createRange(8.0, 9.4);
      expect(range?.low.gradePoint).toBe(8.0);
      expect(range?.high.gradePoint).toBe(9.4);
    });

    it('should return null for invalid points', () => {
      expect(createRange(99, 100)).toBeNull();
    });
  });

  describe('createRangeFromAbbreviations', () => {
    it('should create range from abbreviations', () => {
      const range = createRangeFromAbbreviations('VF', 'NM');
      expect(range?.low.gradePoint).toBe(8.0);
      expect(range?.high.gradePoint).toBe(9.4);
    });

    it('should return null for invalid abbreviations', () => {
      expect(createRangeFromAbbreviations('XX', 'YY')).toBeNull();
    });
  });
});
