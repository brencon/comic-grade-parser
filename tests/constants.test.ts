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
  RANGE_PATTERNS,
  GRADE_BOUNDS,
  ABBREVIATION_TO_GRADE,
  GRADE_TO_ABBREVIATION,
} from '../src/constants.js';

describe('constants', () => {
  describe('GRADE_SCALE', () => {
    it('should have 25 numeric grade definitions', () => {
      expect(GRADE_SCALE).toHaveLength(25);
    });

    it('should have highest grade of 10.0 (Gem Mint)', () => {
      expect(GRADE_SCALE[0]?.gradePoint).toBe(10.0);
      expect(GRADE_SCALE[0]?.abbreviation).toBe('GM');
    });

    it('should have lowest grade of 0.5 (Poor)', () => {
      expect(GRADE_SCALE[GRADE_SCALE.length - 1]?.gradePoint).toBe(0.5);
      expect(GRADE_SCALE[GRADE_SCALE.length - 1]?.abbreviation).toBe('PR');
    });

    it('should be sorted from highest to lowest', () => {
      for (let i = 0; i < GRADE_SCALE.length - 1; i++) {
        const current = GRADE_SCALE[i];
        const next = GRADE_SCALE[i + 1];
        if (current && next) {
          expect(current.gradePoint).toBeGreaterThan(next.gradePoint);
        }
      }
    });

    it('should have valid regex patterns', () => {
      for (const grade of GRADE_SCALE) {
        expect(grade.patterns.length).toBeGreaterThan(0);
        for (const pattern of grade.patterns) {
          expect(pattern).toBeInstanceOf(RegExp);
        }
      }
    });
  });

  describe('TEXT_GRADE_PATTERNS', () => {
    it('should have text-based grade definitions', () => {
      expect(TEXT_GRADE_PATTERNS.length).toBeGreaterThan(0);
    });

    it('should include compound grades like NM/M', () => {
      const nmm = TEXT_GRADE_PATTERNS.find((g) => g.abbreviation === 'NM/M');
      expect(nmm).toBeDefined();
      expect(nmm?.gradePoint).toBe(9.8);
    });

    it('should include plus/minus variants', () => {
      const nmPlus = TEXT_GRADE_PATTERNS.find((g) => g.abbreviation === 'NM+');
      const nmMinus = TEXT_GRADE_PATTERNS.find((g) => g.abbreviation === 'NM-');
      expect(nmPlus).toBeDefined();
      expect(nmMinus).toBeDefined();
    });

    it('should have case-insensitive patterns for text grades', () => {
      for (const grade of TEXT_GRADE_PATTERNS) {
        for (const pattern of grade.patterns) {
          // Check that pattern has 'i' flag or is designed for both cases
          expect(pattern.flags.includes('i') || /\\b[A-Z]/.test(pattern.source)).toBe(true);
        }
      }
    });
  });

  describe('ALL_GRADES', () => {
    it('should combine numeric and text grades', () => {
      expect(ALL_GRADES.length).toBe(GRADE_SCALE.length + TEXT_GRADE_PATTERNS.length);
    });

    it('should have numeric grades first', () => {
      expect(ALL_GRADES[0]?.gradePoint).toBe(10.0);
      expect(ALL_GRADES[0]?.patterns[0]?.source).toContain('10\\.0');
    });
  });

  describe('LABEL_PATTERNS', () => {
    it('should have patterns for universal label', () => {
      expect(LABEL_PATTERNS.universal.length).toBeGreaterThan(0);
    });

    it('should have patterns for signature series', () => {
      expect(LABEL_PATTERNS.signature.length).toBeGreaterThan(0);
    });

    it('should have patterns for qualified label', () => {
      expect(LABEL_PATTERNS.qualified.length).toBeGreaterThan(0);
    });

    it('should have patterns for restored label', () => {
      expect(LABEL_PATTERNS.restored.length).toBeGreaterThan(0);
    });

    it('should have patterns for conserved label', () => {
      expect(LABEL_PATTERNS.conserved.length).toBeGreaterThan(0);
    });

    it('should match expected label patterns', () => {
      expect(LABEL_PATTERNS.signature.some((p) => p.test('signature series'))).toBe(true);
      expect(LABEL_PATTERNS.universal.some((p) => p.test('blue label'))).toBe(true);
      expect(LABEL_PATTERNS.qualified.some((p) => p.test('qualified'))).toBe(true);
      expect(LABEL_PATTERNS.restored.some((p) => p.test('restored'))).toBe(true);
      expect(LABEL_PATTERNS.conserved.some((p) => p.test('conserved'))).toBe(true);
    });
  });

  describe('GRADING_COMPANY_PATTERNS', () => {
    it('should have CGC patterns', () => {
      expect(GRADING_COMPANY_PATTERNS.CGC.length).toBeGreaterThan(0);
      expect(GRADING_COMPANY_PATTERNS.CGC.some((p) => p.test('CGC'))).toBe(true);
    });

    it('should have CBCS patterns', () => {
      expect(GRADING_COMPANY_PATTERNS.CBCS.length).toBeGreaterThan(0);
      expect(GRADING_COMPANY_PATTERNS.CBCS.some((p) => p.test('CBCS'))).toBe(true);
    });

    it('should have PGX patterns', () => {
      expect(GRADING_COMPANY_PATTERNS.PGX.length).toBeGreaterThan(0);
      expect(GRADING_COMPANY_PATTERNS.PGX.some((p) => p.test('PGX'))).toBe(true);
    });
  });

  describe('RAW_PATTERNS', () => {
    it('should have raw comic patterns', () => {
      expect(RAW_PATTERNS.length).toBeGreaterThan(0);
    });

    it('should match common raw indicators', () => {
      expect(RAW_PATTERNS.some((p) => p.test('raw'))).toBe(true);
      expect(RAW_PATTERNS.some((p) => p.test('ungraded'))).toBe(true);
    });
  });

  describe('SLABBED_PATTERNS', () => {
    it('should have slabbed comic patterns', () => {
      expect(SLABBED_PATTERNS.length).toBeGreaterThan(0);
    });

    it('should match common slabbed indicators', () => {
      expect(SLABBED_PATTERNS.some((p) => p.test('slabbed'))).toBe(true);
      expect(SLABBED_PATTERNS.some((p) => p.test('graded'))).toBe(true);
      expect(SLABBED_PATTERNS.some((p) => p.test('CGC'))).toBe(true);
    });
  });

  describe('RANGE_PATTERNS', () => {
    it('should have range detection patterns', () => {
      expect(RANGE_PATTERNS.length).toBeGreaterThan(0);
    });

    it('should match common range formats', () => {
      expect(RANGE_PATTERNS.some((p) => p.test('VG to FN'))).toBe(true);
      expect(RANGE_PATTERNS.some((p) => p.test('4.0-6.0'))).toBe(true);
    });
  });

  describe('GRADE_BOUNDS', () => {
    it('should have MIN of 0.5', () => {
      expect(GRADE_BOUNDS.MIN).toBe(0.5);
    });

    it('should have MAX of 10.0', () => {
      expect(GRADE_BOUNDS.MAX).toBe(10.0);
    });
  });

  describe('ABBREVIATION_TO_GRADE', () => {
    it('should be a Map', () => {
      expect(ABBREVIATION_TO_GRADE).toBeInstanceOf(Map);
    });

    it('should have 25 entries', () => {
      expect(ABBREVIATION_TO_GRADE.size).toBe(25);
    });

    it('should map GM to 10.0', () => {
      expect(ABBREVIATION_TO_GRADE.get('GM')).toBe(10.0);
    });

    it('should map NM to 9.4', () => {
      expect(ABBREVIATION_TO_GRADE.get('NM')).toBe(9.4);
    });

    it('should map VF to 8.0', () => {
      expect(ABBREVIATION_TO_GRADE.get('VF')).toBe(8.0);
    });

    it('should map PR to 0.5', () => {
      expect(ABBREVIATION_TO_GRADE.get('PR')).toBe(0.5);
    });
  });

  describe('GRADE_TO_ABBREVIATION', () => {
    it('should be a Map', () => {
      expect(GRADE_TO_ABBREVIATION).toBeInstanceOf(Map);
    });

    it('should have same size as ABBREVIATION_TO_GRADE', () => {
      expect(GRADE_TO_ABBREVIATION.size).toBe(ABBREVIATION_TO_GRADE.size);
    });

    it('should map 10.0 to GM', () => {
      expect(GRADE_TO_ABBREVIATION.get(10.0)).toBe('GM');
    });

    it('should map 9.4 to NM', () => {
      expect(GRADE_TO_ABBREVIATION.get(9.4)).toBe('NM');
    });

    it('should map 8.0 to VF', () => {
      expect(GRADE_TO_ABBREVIATION.get(8.0)).toBe('VF');
    });

    it('should be inverse of ABBREVIATION_TO_GRADE', () => {
      for (const [abbr, grade] of ABBREVIATION_TO_GRADE) {
        expect(GRADE_TO_ABBREVIATION.get(grade)).toBe(abbr);
      }
    });
  });
});
