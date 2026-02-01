/**
 * Tests for constants.ts
 */

import { describe, it, expect } from 'vitest';
import {
  GRADE_SCALE,
  TEXT_GRADE_PATTERNS,
  ALL_GRADES,
  LABEL_PATTERNS,
  GRADING_COMPANY_PATTERNS,
  RAW_PATTERNS,
  SLABBED_PATTERNS,
  GRADE_BOUNDS,
  ABBREVIATION_TO_GRADE,
  GRADE_TO_ABBREVIATION,
} from '../src/constants.js';

describe('constants', () => {
  describe('GRADE_SCALE', () => {
    it('should have 25 numeric grade definitions', () => {
      expect(GRADE_SCALE).toHaveLength(25);
    });

    it('should have highest grade of 10.0', () => {
      expect(GRADE_SCALE[0]?.gradePoint).toBe(10.0);
    });

    it('should have lowest grade of 0.5', () => {
      expect(GRADE_SCALE[GRADE_SCALE.length - 1]?.gradePoint).toBe(0.5);
    });
  });

  describe('TEXT_GRADE_PATTERNS', () => {
    it('should have text-based grade definitions', () => {
      expect(TEXT_GRADE_PATTERNS.length).toBeGreaterThan(0);
    });
  });

  describe('ALL_GRADES', () => {
    it('should combine numeric and text grades', () => {
      expect(ALL_GRADES.length).toBe(GRADE_SCALE.length + TEXT_GRADE_PATTERNS.length);
    });
  });

  describe('LABEL_PATTERNS', () => {
    it('should have patterns for all label types', () => {
      expect(LABEL_PATTERNS.universal.length).toBeGreaterThan(0);
      expect(LABEL_PATTERNS.signature.length).toBeGreaterThan(0);
      expect(LABEL_PATTERNS.qualified.length).toBeGreaterThan(0);
      expect(LABEL_PATTERNS.restored.length).toBeGreaterThan(0);
      expect(LABEL_PATTERNS.conserved.length).toBeGreaterThan(0);
    });
  });

  describe('GRADING_COMPANY_PATTERNS', () => {
    it('should have patterns for CGC, CBCS, PGX', () => {
      expect(GRADING_COMPANY_PATTERNS.CGC.length).toBeGreaterThan(0);
      expect(GRADING_COMPANY_PATTERNS.CBCS.length).toBeGreaterThan(0);
      expect(GRADING_COMPANY_PATTERNS.PGX.length).toBeGreaterThan(0);
    });
  });

  describe('RAW_PATTERNS', () => {
    it('should have raw detection patterns', () => {
      expect(RAW_PATTERNS.length).toBeGreaterThan(0);
    });
  });

  describe('SLABBED_PATTERNS', () => {
    it('should have slabbed detection patterns', () => {
      expect(SLABBED_PATTERNS.length).toBeGreaterThan(0);
    });
  });

  describe('GRADE_BOUNDS', () => {
    it('should have correct min and max', () => {
      expect(GRADE_BOUNDS.MIN).toBe(0.5);
      expect(GRADE_BOUNDS.MAX).toBe(10.0);
    });
  });

  describe('ABBREVIATION_TO_GRADE', () => {
    it('should map abbreviations to grades', () => {
      expect(ABBREVIATION_TO_GRADE.get('NM')).toBe(9.4);
      expect(ABBREVIATION_TO_GRADE.get('VF')).toBe(8.0);
      expect(ABBREVIATION_TO_GRADE.get('GM')).toBe(10.0);
    });
  });

  describe('GRADE_TO_ABBREVIATION', () => {
    it('should map grades to abbreviations', () => {
      expect(GRADE_TO_ABBREVIATION.get(9.4)).toBe('NM');
      expect(GRADE_TO_ABBREVIATION.get(8.0)).toBe('VF');
      expect(GRADE_TO_ABBREVIATION.get(10.0)).toBe('GM');
    });
  });
});
