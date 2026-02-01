/**
 * Tests for label-detector.ts
 */

import { describe, it, expect } from 'vitest';
import {
  detectLabelType,
  detectGradingCompany,
  detectLabel,
  isSignatureSeries,
  isRestored,
  isQualified,
  getMatchedLabelPatterns,
} from '../src/label-detector.js';

describe('label-detector', () => {
  describe('detectLabelType', () => {
    it('should detect universal label', () => {
      expect(detectLabelType('CGC Universal Blue Label')).toBe('universal');
    });

    it('should detect signature series', () => {
      expect(detectLabelType('CGC Signature Series')).toBe('signature');
    });

    it('should detect qualified label', () => {
      expect(detectLabelType('CGC Qualified')).toBe('qualified');
    });

    it('should detect restored label', () => {
      expect(detectLabelType('CGC Restored')).toBe('restored');
    });

    it('should detect conserved label', () => {
      expect(detectLabelType('CGC Conserved')).toBe('conserved');
    });

    it('should return unknown for no label', () => {
      expect(detectLabelType('Spider-Man #300')).toBe('unknown');
    });

    it('should return unknown for empty/null', () => {
      expect(detectLabelType('')).toBe('unknown');
      expect(detectLabelType(null as unknown as string)).toBe('unknown');
    });
  });

  describe('detectGradingCompany', () => {
    it('should detect CGC', () => {
      expect(detectGradingCompany('CGC 9.8')).toBe('CGC');
    });

    it('should detect CBCS', () => {
      expect(detectGradingCompany('CBCS 9.6')).toBe('CBCS');
    });

    it('should detect PGX', () => {
      expect(detectGradingCompany('PGX 9.4')).toBe('PGX');
    });

    it('should return unknown for no company', () => {
      expect(detectGradingCompany('Spider-Man #300')).toBe('unknown');
    });
  });

  describe('detectLabel', () => {
    it('should return full detection result', () => {
      const result = detectLabel('CGC 9.8 Signature Series');
      expect(result.labelType).toBe('signature');
      expect(result.gradingCompany).toBe('CGC');
      expect(result.matchedPatterns.length).toBeGreaterThan(0);
    });
  });

  describe('isSignatureSeries', () => {
    it('should return true for signature series', () => {
      expect(isSignatureSeries('CGC Signature Series 9.8')).toBe(true);
    });

    it('should return false for non-signature', () => {
      expect(isSignatureSeries('CGC Universal 9.8')).toBe(false);
    });
  });

  describe('isRestored', () => {
    it('should return true for restored comics', () => {
      expect(isRestored('CGC Restored')).toBe(true);
    });

    it('should return true for conserved comics', () => {
      expect(isRestored('CGC Conserved')).toBe(true);
    });

    it('should return false for non-restored', () => {
      expect(isRestored('CGC Universal 9.8')).toBe(false);
    });
  });

  describe('isQualified', () => {
    it('should return true for qualified label', () => {
      expect(isQualified('CGC Qualified')).toBe(true);
    });

    it('should return false for non-qualified', () => {
      expect(isQualified('CGC Universal 9.8')).toBe(false);
    });
  });

  describe('getMatchedLabelPatterns', () => {
    it('should return matched patterns', () => {
      const patterns = getMatchedLabelPatterns('CGC Signature Series');
      expect(patterns.length).toBeGreaterThan(0);
    });

    it('should return empty array for no matches', () => {
      expect(getMatchedLabelPatterns('Spider-Man')).toHaveLength(0);
    });

    it('should return empty for empty/null', () => {
      expect(getMatchedLabelPatterns('')).toHaveLength(0);
      expect(getMatchedLabelPatterns(null as unknown as string)).toHaveLength(0);
    });
  });
});
