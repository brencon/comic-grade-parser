/**
 * Tests for condition detector module.
 */

import { describe, it, expect } from 'vitest';
import {
  detectCondition,
  isSlabbed,
  isRaw,
  detectGradingCompany,
} from '../src/condition-detector.js';

describe('condition-detector module', () => {
  describe('detectCondition', () => {
    describe('slabbed detection', () => {
      it('should detect CGC slabbed', () => {
        expect(detectCondition('CGC 9.8')).toBe('slabbed');
        expect(detectCondition('cgc graded')).toBe('slabbed');
      });

      it('should detect CBCS slabbed', () => {
        expect(detectCondition('CBCS 9.8')).toBe('slabbed');
        expect(detectCondition('cbcs certified')).toBe('slabbed');
      });

      it('should detect PGX slabbed', () => {
        expect(detectCondition('PGX 9.4')).toBe('slabbed');
        expect(detectCondition('pgx graded')).toBe('slabbed');
      });

      it('should detect slab/slabbed keywords', () => {
        expect(detectCondition('slabbed copy')).toBe('slabbed');
        expect(detectCondition('slab copy')).toBe('slabbed');
      });

      it('should detect encapsulated', () => {
        expect(detectCondition('encapsulated comic')).toBe('slabbed');
      });

      it('should detect graded book/comic', () => {
        expect(detectCondition('graded comic')).toBe('slabbed');
        expect(detectCondition('graded book')).toBe('slabbed');
      });

      it('should detect professionally graded', () => {
        expect(detectCondition('professionally graded')).toBe('slabbed');
      });

      it('should detect third party graded', () => {
        expect(detectCondition('third party graded')).toBe('slabbed');
        expect(detectCondition('third-party graded')).toBe('slabbed');
      });
    });

    describe('raw detection', () => {
      it('should detect raw keyword', () => {
        expect(detectCondition('raw copy')).toBe('raw');
        expect(detectCondition('RAW')).toBe('raw');
      });

      it('should detect ungraded', () => {
        expect(detectCondition('ungraded')).toBe('raw');
        expect(detectCondition('un-graded')).toBe('raw');
      });

      it('should detect not graded', () => {
        expect(detectCondition('not graded')).toBe('raw');
      });

      it('should detect non-graded', () => {
        expect(detectCondition('non graded')).toBe('raw');
        expect(detectCondition('non-graded')).toBe('raw');
      });

      it('should detect no slab', () => {
        expect(detectCondition('no slab')).toBe('raw');
      });

      it('should prioritize raw over slabbed indicators', () => {
        // If someone says "raw" explicitly, they mean raw even with other context
        expect(detectCondition('raw CGC style')).toBe('raw');
      });
    });

    describe('unknown detection', () => {
      it('should return unknown for no indicators', () => {
        expect(detectCondition('Spider-Man #1')).toBe('unknown');
        expect(detectCondition('comic book for sale')).toBe('unknown');
        expect(detectCondition('NM condition')).toBe('unknown');
      });

      it('should return unknown for empty input', () => {
        expect(detectCondition('')).toBe('unknown');
        expect(detectCondition('   ')).toBe('unknown');
      });

      it('should return unknown for null/undefined', () => {
        expect(detectCondition(null as unknown as string)).toBe('unknown');
        expect(detectCondition(undefined as unknown as string)).toBe('unknown');
      });

      it('should return unknown for non-string', () => {
        expect(detectCondition(123 as unknown as string)).toBe('unknown');
      });
    });
  });

  describe('isSlabbed', () => {
    it('should return true for slabbed comics', () => {
      expect(isSlabbed('CGC 9.8')).toBe(true);
      expect(isSlabbed('CBCS 9.6')).toBe(true);
      expect(isSlabbed('PGX 9.4')).toBe(true);
      expect(isSlabbed('slabbed copy')).toBe(true);
    });

    it('should return false for raw/unknown', () => {
      expect(isSlabbed('raw copy')).toBe(false);
      expect(isSlabbed('Spider-Man #1')).toBe(false);
    });
  });

  describe('isRaw', () => {
    it('should return true for raw comics', () => {
      expect(isRaw('raw copy')).toBe(true);
      expect(isRaw('ungraded')).toBe(true);
      expect(isRaw('not graded')).toBe(true);
    });

    it('should return false for slabbed/unknown', () => {
      expect(isRaw('CGC 9.8')).toBe(false);
      expect(isRaw('Spider-Man #1')).toBe(false);
    });
  });

  describe('detectGradingCompany', () => {
    it('should detect CGC', () => {
      expect(detectGradingCompany('CGC 9.8')).toBe('CGC');
      expect(detectGradingCompany('cgc graded')).toBe('CGC');
    });

    it('should detect CBCS', () => {
      expect(detectGradingCompany('CBCS 9.8')).toBe('CBCS');
      expect(detectGradingCompany('cbcs certified')).toBe('CBCS');
    });

    it('should detect PGX', () => {
      expect(detectGradingCompany('PGX 9.4')).toBe('PGX');
      expect(detectGradingCompany('pgx graded')).toBe('PGX');
    });

    it('should return null for no grading company', () => {
      expect(detectGradingCompany('raw copy')).toBeNull();
      expect(detectGradingCompany('Spider-Man #1')).toBeNull();
      expect(detectGradingCompany('')).toBeNull();
    });

    it('should return null for invalid input', () => {
      expect(detectGradingCompany(null as unknown as string)).toBeNull();
      expect(detectGradingCompany(undefined as unknown as string)).toBeNull();
    });

    it('should prioritize CGC when multiple present', () => {
      // CGC is checked first
      expect(detectGradingCompany('CGC vs CBCS')).toBe('CGC');
    });
  });
});
