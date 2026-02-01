/**
 * Tests for range parser module.
 */

import { describe, it, expect } from 'vitest';
import {
  parseGradeRange,
  hasGradeRange,
  getRangeMidpoint,
  isGradeInRange,
} from '../src/range-parser.js';

describe('range-parser module', () => {
  describe('parseGradeRange', () => {
    describe('numeric ranges', () => {
      it('should parse decimal numeric ranges', () => {
        const range = parseGradeRange('8.0-9.4');
        expect(range).not.toBeNull();
        expect(range?.low.gradePoint).toBe(8.0);
        expect(range?.high.gradePoint).toBe(9.4);
        expect(range?.originalText).toBe('8.0-9.4');
      });

      it('should parse ranges with spaces', () => {
        const range = parseGradeRange('8.0 - 9.4');
        expect(range).not.toBeNull();
        expect(range?.low.gradePoint).toBe(8.0);
        expect(range?.high.gradePoint).toBe(9.4);
      });

      it('should handle reversed ranges', () => {
        const range = parseGradeRange('9.4-8.0');
        expect(range).not.toBeNull();
        expect(range?.low.gradePoint).toBe(8.0);
        expect(range?.high.gradePoint).toBe(9.4);
      });

      it('should parse ranges with en-dash', () => {
        const range = parseGradeRange('8.0–9.4');
        expect(range).not.toBeNull();
        expect(range?.low.gradePoint).toBe(8.0);
      });

      it('should parse ranges with em-dash', () => {
        const range = parseGradeRange('8.0—9.4');
        expect(range).not.toBeNull();
        expect(range?.low.gradePoint).toBe(8.0);
      });
    });

    describe('abbreviation ranges', () => {
      it('should parse VF-NM', () => {
        const range = parseGradeRange('VF-NM');
        expect(range).not.toBeNull();
        expect(range?.low.gradePoint).toBe(8.0);
        expect(range?.high.gradePoint).toBe(9.4);
        expect(range?.low.gradeAbbreviation).toBe('VF');
        expect(range?.high.gradeAbbreviation).toBe('NM');
      });

      it('should parse VG-FN', () => {
        const range = parseGradeRange('VG-FN');
        expect(range).not.toBeNull();
        expect(range?.low.gradePoint).toBe(4.0);
        expect(range?.high.gradePoint).toBe(6.0);
      });

      it('should parse GD-VG', () => {
        const range = parseGradeRange('GD-VG');
        expect(range).not.toBeNull();
        expect(range?.low.gradePoint).toBe(2.0);
        expect(range?.high.gradePoint).toBe(4.0);
      });

      it('should parse FN-VF', () => {
        const range = parseGradeRange('FN-VF');
        expect(range).not.toBeNull();
        expect(range?.low.gradePoint).toBe(6.0);
        expect(range?.high.gradePoint).toBe(8.0);
      });

      it('should parse FR-GD', () => {
        const range = parseGradeRange('FR-GD');
        expect(range).not.toBeNull();
        expect(range?.low.gradePoint).toBe(1.0);
        expect(range?.high.gradePoint).toBe(2.0);
      });

      it('should parse PR-FR', () => {
        const range = parseGradeRange('PR-FR');
        expect(range).not.toBeNull();
        expect(range?.low.gradePoint).toBe(0.5);
        expect(range?.high.gradePoint).toBe(1.0);
      });

      it('should parse case insensitively', () => {
        const range = parseGradeRange('vf-nm');
        expect(range).not.toBeNull();
        expect(range?.low.gradePoint).toBe(8.0);
        expect(range?.high.gradePoint).toBe(9.4);
      });

      it('should parse with spaces', () => {
        const range = parseGradeRange('VF - NM');
        expect(range).not.toBeNull();
        expect(range?.low.gradePoint).toBe(8.0);
        expect(range?.high.gradePoint).toBe(9.4);
      });

      it('should parse GM ranges', () => {
        const range = parseGradeRange('NM-GM');
        expect(range).not.toBeNull();
        expect(range?.low.gradePoint).toBe(9.4);
        expect(range?.high.gradePoint).toBe(10.0);
      });
    });

    describe('full name ranges', () => {
      it('should parse Very Fine-Near Mint', () => {
        const range = parseGradeRange('Very Fine-Near Mint');
        expect(range).not.toBeNull();
        expect(range?.low.gradePoint).toBe(8.0);
        expect(range?.high.gradePoint).toBe(9.4);
      });

      it('should parse Good-Very Good', () => {
        const range = parseGradeRange('Good-Very Good');
        expect(range).not.toBeNull();
        expect(range?.low.gradePoint).toBe(2.0);
        expect(range?.high.gradePoint).toBe(4.0);
      });

      it('should parse Fine-Very Fine', () => {
        const range = parseGradeRange('Fine-Very Fine');
        expect(range).not.toBeNull();
        expect(range?.low.gradePoint).toBe(6.0);
        expect(range?.high.gradePoint).toBe(8.0);
      });

      it('should parse Very Good-Fine', () => {
        const range = parseGradeRange('Very Good-Fine');
        expect(range).not.toBeNull();
        expect(range?.low.gradePoint).toBe(4.0);
        expect(range?.high.gradePoint).toBe(6.0);
      });

      it('should parse Fair-Good', () => {
        const range = parseGradeRange('Fair-Good');
        expect(range).not.toBeNull();
        expect(range?.low.gradePoint).toBe(1.0);
        expect(range?.high.gradePoint).toBe(2.0);
      });

      it('should parse Poor-Fair', () => {
        const range = parseGradeRange('Poor-Fair');
        expect(range).not.toBeNull();
        expect(range?.low.gradePoint).toBe(0.5);
        expect(range?.high.gradePoint).toBe(1.0);
      });

      it('should parse Gem Mint ranges', () => {
        const range = parseGradeRange('Near Mint-Gem Mint');
        expect(range).not.toBeNull();
        expect(range?.low.gradePoint).toBe(9.4);
        expect(range?.high.gradePoint).toBe(10.0);
      });
    });

    describe('edge cases', () => {
      it('should return null for empty input', () => {
        expect(parseGradeRange('')).toBeNull();
        expect(parseGradeRange('   ')).toBeNull();
      });

      it('should return null for null/undefined', () => {
        expect(parseGradeRange(null as unknown as string)).toBeNull();
        expect(parseGradeRange(undefined as unknown as string)).toBeNull();
      });

      it('should return null for non-string', () => {
        expect(parseGradeRange(123 as unknown as string)).toBeNull();
      });

      it('should return null for single grades', () => {
        expect(parseGradeRange('VF')).toBeNull();
        expect(parseGradeRange('9.8')).toBeNull();
        expect(parseGradeRange('Near Mint')).toBeNull();
      });

      it('should return null for invalid range grades', () => {
        expect(parseGradeRange('XX-YY')).toBeNull();
        expect(parseGradeRange('99.9-100.0')).toBeNull();
      });

      it('should parse ranges in context', () => {
        const range = parseGradeRange('Comic is in VF-NM condition');
        expect(range).not.toBeNull();
        expect(range?.low.gradePoint).toBe(8.0);
      });
    });
  });

  describe('hasGradeRange', () => {
    it('should return true for valid ranges', () => {
      expect(hasGradeRange('VF-NM')).toBe(true);
      expect(hasGradeRange('8.0-9.4')).toBe(true);
      expect(hasGradeRange('Very Fine-Near Mint')).toBe(true);
    });

    it('should return false for non-ranges', () => {
      expect(hasGradeRange('VF')).toBe(false);
      expect(hasGradeRange('9.8')).toBe(false);
      expect(hasGradeRange('Spider-Man #1')).toBe(false);
    });
  });

  describe('getRangeMidpoint', () => {
    it('should calculate midpoint', () => {
      const range = parseGradeRange('8.0-9.4');
      expect(range).not.toBeNull();
      expect(getRangeMidpoint(range!)).toBe(8.7);
    });

    it('should handle equal bounds', () => {
      const range = parseGradeRange('VF-VF');
      expect(range).not.toBeNull();
      expect(getRangeMidpoint(range!)).toBe(8.0);
    });
  });

  describe('isGradeInRange', () => {
    it('should return true for grades within range', () => {
      const range = parseGradeRange('VF-NM');
      expect(range).not.toBeNull();
      expect(isGradeInRange(8.0, range!)).toBe(true);
      expect(isGradeInRange(8.5, range!)).toBe(true);
      expect(isGradeInRange(9.0, range!)).toBe(true);
      expect(isGradeInRange(9.4, range!)).toBe(true);
    });

    it('should return false for grades outside range', () => {
      const range = parseGradeRange('VF-NM');
      expect(range).not.toBeNull();
      expect(isGradeInRange(7.5, range!)).toBe(false);
      expect(isGradeInRange(9.6, range!)).toBe(false);
      expect(isGradeInRange(6.0, range!)).toBe(false);
    });
  });
});
