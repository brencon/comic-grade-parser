/**
 * Tests for confidence scoring module.
 */

import { describe, it, expect } from 'vitest';
import {
  analyzeConfidenceFactors,
  calculateConfidence,
  createHighConfidence,
  createLowConfidence,
} from '../src/confidence.js';
import type { ComicGrade, GradeRange } from '../src/types.js';

describe('confidence module', () => {
  const sampleGrade: ComicGrade = {
    gradePoint: 9.8,
    gradeAbbreviation: 'NM/M',
    gradeDescription: 'Near Mint/Mint',
  };

  const sampleRange: GradeRange = {
    low: { gradePoint: 8.0, gradeAbbreviation: 'VF', gradeDescription: 'Very Fine' },
    high: { gradePoint: 9.4, gradeAbbreviation: 'NM', gradeDescription: 'Near Mint' },
    originalText: 'VF-NM',
  };

  describe('analyzeConfidenceFactors', () => {
    it('should detect numeric grade', () => {
      const factors = analyzeConfidenceFactors(
        'CGC 9.8',
        sampleGrade,
        null,
        'slabbed'
      );
      expect(factors.hasGrade).toBe(true);
      expect(factors.isNumericGrade).toBe(true);
    });

    it('should detect full name grade', () => {
      const factors = analyzeConfidenceFactors(
        'Near Mint condition',
        sampleGrade,
        null,
        'unknown'
      );
      expect(factors.hasGrade).toBe(true);
      expect(factors.isFullNameGrade).toBe(true);
    });

    it('should detect slabbed condition', () => {
      const factors = analyzeConfidenceFactors(
        'CGC 9.8',
        sampleGrade,
        null,
        'slabbed'
      );
      expect(factors.hasCondition).toBe(true);
      expect(factors.isSlabbed).toBe(true);
    });

    it('should detect range', () => {
      const factors = analyzeConfidenceFactors(
        'VF-NM condition',
        null,
        sampleRange,
        'unknown'
      );
      expect(factors.isRange).toBe(true);
    });

    it('should detect conflicting grades', () => {
      const factors = analyzeConfidenceFactors(
        'NM VF FN grade',
        sampleGrade,
        null,
        'unknown'
      );
      expect(factors.hasConflictingGrades).toBe(true);
    });

    it('should detect ambiguous terms', () => {
      const factors = analyzeConfidenceFactors(
        'about NM maybe VF',
        sampleGrade,
        null,
        'unknown'
      );
      expect(factors.hasAmbiguousTerms).toBe(true);
    });

    it('should detect short text', () => {
      const factors = analyzeConfidenceFactors('NM', sampleGrade, null, 'unknown');
      expect(factors.isShortText).toBe(true);
    });

    it('should detect various ambiguous patterns', () => {
      const patterns = [
        'approximately NM',
        'estimated VF',
        'maybe NM',
        'possibly VF',
        'i think NM',
        'looks like NM',
        'probably VF',
      ];

      for (const text of patterns) {
        const factors = analyzeConfidenceFactors(
          text,
          sampleGrade,
          null,
          'unknown'
        );
        expect(factors.hasAmbiguousTerms).toBe(true);
      }
    });

    it('should handle Very Fine and Very Good full names', () => {
      const vfFactors = analyzeConfidenceFactors(
        'Very Fine condition',
        sampleGrade,
        null,
        'unknown'
      );
      expect(vfFactors.isFullNameGrade).toBe(true);

      const vgFactors = analyzeConfidenceFactors(
        'Very Good condition',
        sampleGrade,
        null,
        'unknown'
      );
      expect(vgFactors.isFullNameGrade).toBe(true);
    });

    it('should handle Gem Mint full name', () => {
      const factors = analyzeConfidenceFactors(
        'Gem Mint condition',
        sampleGrade,
        null,
        'unknown'
      );
      expect(factors.isFullNameGrade).toBe(true);
    });
  });

  describe('calculateConfidence', () => {
    it('should return low confidence for no grade', () => {
      const confidence = calculateConfidence(
        'Spider-Man #1',
        null,
        null,
        'unknown'
      );
      expect(confidence.level).toBe('low');
      expect(confidence.score).toBe(0.1);
      expect(confidence.reasons).toContain('No grade detected in text');
    });

    it('should return high confidence for numeric slabbed grade', () => {
      const confidence = calculateConfidence(
        'CGC 9.8 White Pages',
        sampleGrade,
        null,
        'slabbed'
      );
      expect(confidence.level).toBe('high');
      expect(confidence.score).toBeGreaterThanOrEqual(0.7);
    });

    it('should boost confidence for numeric grade', () => {
      const numericConf = calculateConfidence(
        'CGC 9.8',
        sampleGrade,
        null,
        'unknown'
      );
      const textConf = calculateConfidence(
        'NM condition',
        sampleGrade,
        null,
        'unknown'
      );
      expect(numericConf.score).toBeGreaterThan(textConf.score);
    });

    it('should boost confidence for slabbed condition', () => {
      const slabbedConf = calculateConfidence(
        'NM CGC',
        sampleGrade,
        null,
        'slabbed'
      );
      const unknownConf = calculateConfidence(
        'NM',
        sampleGrade,
        null,
        'unknown'
      );
      expect(slabbedConf.score).toBeGreaterThan(unknownConf.score);
    });

    it('should reduce confidence for ranges', () => {
      const rangeConf = calculateConfidence(
        'VF-NM condition',
        sampleGrade,
        sampleRange,
        'unknown'
      );
      const singleConf = calculateConfidence(
        'VF condition here',
        sampleGrade,
        null,
        'unknown'
      );
      expect(rangeConf.score).toBeLessThan(singleConf.score);
    });

    it('should reduce confidence for conflicts', () => {
      const conflictConf = calculateConfidence(
        'NM VF FN grade',
        sampleGrade,
        null,
        'unknown'
      );
      const singleConf = calculateConfidence(
        'NM grade only',
        sampleGrade,
        null,
        'unknown'
      );
      expect(conflictConf.score).toBeLessThan(singleConf.score);
    });

    it('should reduce confidence for ambiguous text', () => {
      const ambiguousConf = calculateConfidence(
        'probably NM maybe',
        sampleGrade,
        null,
        'unknown'
      );
      const clearConf = calculateConfidence(
        'definitely NM grade',
        sampleGrade,
        null,
        'unknown'
      );
      expect(ambiguousConf.score).toBeLessThan(clearConf.score);
    });

    it('should reduce confidence for short text', () => {
      const shortConf = calculateConfidence('NM', sampleGrade, null, 'unknown');
      const longConf = calculateConfidence(
        'This comic is in Near Mint condition with white pages',
        sampleGrade,
        null,
        'unknown'
      );
      expect(shortConf.score).toBeLessThan(longConf.score);
    });

    it('should clamp score between 0 and 1', () => {
      // Many negative factors
      const lowConf = calculateConfidence(
        'maybe NM VF FN',
        sampleGrade,
        sampleRange,
        'unknown'
      );
      expect(lowConf.score).toBeGreaterThanOrEqual(0);
      expect(lowConf.score).toBeLessThanOrEqual(1);

      // Many positive factors
      const highConf = calculateConfidence(
        'CGC 9.8 White Pages professionally graded encapsulated',
        sampleGrade,
        null,
        'slabbed'
      );
      expect(highConf.score).toBeGreaterThanOrEqual(0);
      expect(highConf.score).toBeLessThanOrEqual(1);
    });

    it('should classify levels correctly', () => {
      // Force high confidence
      const highConf = calculateConfidence(
        'CGC 9.8 White Pages professional',
        sampleGrade,
        null,
        'slabbed'
      );
      expect(highConf.level).toBe('high');

      // Force low confidence
      const lowConf = calculateConfidence(
        'maybe about NM VF FN PR GD',
        sampleGrade,
        sampleRange,
        'unknown'
      );
      expect(['low', 'medium']).toContain(lowConf.level);
    });

    it('should add reason for condition detection', () => {
      const rawConf = calculateConfidence(
        'raw NM comic',
        sampleGrade,
        null,
        'raw'
      );
      expect(rawConf.reasons).toContain('Condition detected');
    });

    it('should handle full name grades in confidence', () => {
      const fullNameConf = calculateConfidence(
        'Near Mint condition comic book for sale',
        sampleGrade,
        null,
        'unknown'
      );
      expect(fullNameConf.reasons).toContain('Full grade name detected');
    });
  });

  describe('createHighConfidence', () => {
    it('should create high confidence score', () => {
      const conf = createHighConfidence();
      expect(conf.level).toBe('high');
      expect(conf.score).toBe(1.0);
      expect(conf.reasons).toContain('Programmatically created');
    });

    it('should accept custom reason', () => {
      const conf = createHighConfidence('Custom reason');
      expect(conf.reasons).toContain('Custom reason');
    });
  });

  describe('createLowConfidence', () => {
    it('should create low confidence score', () => {
      const conf = createLowConfidence('No data');
      expect(conf.level).toBe('low');
      expect(conf.score).toBe(0.1);
      expect(conf.reasons).toContain('No data');
    });
  });
});
