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
      expect(detectLabelType('blue label')).toBe('universal');
    });

    it('should detect signature series', () => {
      expect(detectLabelType('CGC Signature Series')).toBe('signature');
      expect(detectLabelType('Yellow Label SS')).toBe('signature');
      expect(detectLabelType('signed by Stan Lee')).toBe('signature');
    });

    it('should detect qualified label', () => {
      expect(detectLabelType('CGC Qualified')).toBe('qualified');
      expect(detectLabelType('Green Label')).toBe('qualified');
    });

    it('should detect restored label', () => {
      expect(detectLabelType('CGC Restored')).toBe('restored');
      expect(detectLabelType('Purple Label')).toBe('restored');
      expect(detectLabelType('with restoration')).toBe('restored');
    });

    it('should detect conserved label', () => {
      expect(detectLabelType('CGC Conserved')).toBe('conserved');
      expect(detectLabelType('conservation work')).toBe('conserved');
    });

    it('should return unknown for no label', () => {
      expect(detectLabelType('Amazing Spider-Man #300')).toBe('unknown');
    });

    it('should return unknown for empty string', () => {
      expect(detectLabelType('')).toBe('unknown');
    });

    it('should return unknown for null/undefined', () => {
      expect(detectLabelType(null as unknown as string)).toBe('unknown');
      expect(detectLabelType(undefined as unknown as string)).toBe('unknown');
    });

    it('should be case-insensitive', () => {
      expect(detectLabelType('SIGNATURE SERIES')).toBe('signature');
      expect(detectLabelType('Universal')).toBe('universal');
    });
  });

  describe('detectGradingCompany', () => {
    it('should detect CGC', () => {
      expect(detectGradingCompany('CGC 9.8')).toBe('CGC');
      expect(detectGradingCompany('Certified Guaranty Company')).toBe('CGC');
    });

    it('should detect CBCS', () => {
      expect(detectGradingCompany('CBCS 9.6')).toBe('CBCS');
      expect(detectGradingCompany('Comic Book Certification Service')).toBe('CBCS');
    });

    it('should detect PGX', () => {
      expect(detectGradingCompany('PGX 9.4')).toBe('PGX');
      expect(detectGradingCompany('Professional Grading')).toBe('PGX');
    });

    it('should return unknown for no company', () => {
      expect(detectGradingCompany('Amazing Spider-Man #300')).toBe('unknown');
    });

    it('should return unknown for empty string', () => {
      expect(detectGradingCompany('')).toBe('unknown');
    });

    it('should return unknown for null/undefined', () => {
      expect(detectGradingCompany(null as unknown as string)).toBe('unknown');
      expect(detectGradingCompany(undefined as unknown as string)).toBe('unknown');
    });

    it('should be case-insensitive', () => {
      expect(detectGradingCompany('cgc')).toBe('CGC');
      expect(detectGradingCompany('Cbcs')).toBe('CBCS');
    });
  });

  describe('detectLabel', () => {
    it('should return full detection result', () => {
      const result = detectLabel('CGC 9.8 Signature Series');
      expect(result.labelType).toBe('signature');
      expect(result.gradingCompany).toBe('CGC');
      expect(result.matchedPatterns.length).toBeGreaterThan(0);
    });

    it('should handle multiple indicators', () => {
      const result = detectLabel('CGC Signature Series Yellow Label');
      expect(result.labelType).toBe('signature');
      expect(result.gradingCompany).toBe('CGC');
    });
  });

  describe('isSignatureSeries', () => {
    it('should return true for signature series', () => {
      expect(isSignatureSeries('CGC Signature Series 9.8')).toBe(true);
      expect(isSignatureSeries('SS Yellow Label')).toBe(true);
    });

    it('should return false for non-signature', () => {
      expect(isSignatureSeries('CGC Universal 9.8')).toBe(false);
      expect(isSignatureSeries('Amazing Spider-Man')).toBe(false);
    });
  });

  describe('isRestored', () => {
    it('should return true for restored comics', () => {
      expect(isRestored('CGC Restored')).toBe(true);
      expect(isRestored('purple label')).toBe(true);
    });

    it('should return true for conserved comics', () => {
      expect(isRestored('CGC Conserved')).toBe(true);
      expect(isRestored('conservation work')).toBe(true);
    });

    it('should return false for non-restored', () => {
      expect(isRestored('CGC Universal 9.8')).toBe(false);
    });
  });

  describe('isQualified', () => {
    it('should return true for qualified label', () => {
      expect(isQualified('CGC Qualified')).toBe(true);
      expect(isQualified('green label')).toBe(true);
    });

    it('should return false for non-qualified', () => {
      expect(isQualified('CGC Universal 9.8')).toBe(false);
    });
  });

  describe('getMatchedLabelPatterns', () => {
    it('should return matched patterns', () => {
      const patterns = getMatchedLabelPatterns('CGC Signature Series');
      expect(patterns.length).toBeGreaterThan(0);
      expect(patterns.some((p) => p.includes('signature'))).toBe(true);
      expect(patterns.some((p) => p.includes('company:CGC'))).toBe(true);
    });

    it('should return empty array for no matches', () => {
      const patterns = getMatchedLabelPatterns('Amazing Spider-Man');
      expect(patterns).toHaveLength(0);
    });

    it('should return empty array for empty string', () => {
      expect(getMatchedLabelPatterns('')).toHaveLength(0);
    });

    it('should return empty array for null/undefined', () => {
      expect(getMatchedLabelPatterns(null as unknown as string)).toHaveLength(0);
      expect(getMatchedLabelPatterns(undefined as unknown as string)).toHaveLength(0);
    });
  });
});
