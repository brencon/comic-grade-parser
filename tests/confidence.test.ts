/**
 * Tests for confidence.ts
 */

import { describe, it, expect } from 'vitest';
import {
  calculateConfidenceScore,
  scoreToLevel,
  calculateConfidence,
  buildConfidenceFactors,
  explainConfidence,
  isHighConfidence,
  isAcceptableConfidence,
} from '../src/confidence.js';
import type { ConfidenceFactors } from '../src/confidence.js';

describe('confidence', () => {
  describe('calculateConfidenceScore', () => {
    it('should calculate score for high confidence factors', () => {
      const factors: ConfidenceFactors = {
        hasGrade: true,
        isNumericGrade: true,
        hasConditionState: true,
        hasLabelType: true,
        hasGradingCompany: true,
        hasRange: false,
        multipleGradesFound: false,
        textLength: 50,
      };
      const score = calculateConfidenceScore(factors);
      expect(score).toBeGreaterThan(6);
    });

    it('should reduce score for ambiguity', () => {
      const factors: ConfidenceFactors = {
        hasGrade: true,
        isNumericGrade: false,
        hasConditionState: false,
        hasLabelType: false,
        hasGradingCompany: false,
        hasRange: true,
        multipleGradesFound: true,
        textLength: 10,
      };
      const score = calculateConfidenceScore(factors);
      expect(score).toBeLessThan(3);
    });
  });

  describe('scoreToLevel', () => {
    it('should return high for score >= 6', () => {
      expect(scoreToLevel(6)).toBe('high');
      expect(scoreToLevel(10)).toBe('high');
    });

    it('should return medium for score >= 3', () => {
      expect(scoreToLevel(3)).toBe('medium');
      expect(scoreToLevel(5)).toBe('medium');
    });

    it('should return low for score < 3', () => {
      expect(scoreToLevel(0)).toBe('low');
      expect(scoreToLevel(2)).toBe('low');
    });
  });

  describe('calculateConfidence', () => {
    it('should calculate confidence level', () => {
      const factors: ConfidenceFactors = {
        hasGrade: true,
        isNumericGrade: true,
        hasConditionState: true,
        hasLabelType: true,
        hasGradingCompany: true,
        hasRange: false,
        multipleGradesFound: false,
        textLength: 50,
      };
      expect(calculateConfidence(factors)).toBe('high');
    });
  });

  describe('buildConfidenceFactors', () => {
    it('should build factors from parse results', () => {
      const grade = { gradePoint: 9.4, gradeLetters: 'NM', gradeDescription: 'Near Mint' };
      const factors = buildConfidenceFactors(
        grade,
        null,
        'slabbed',
        'universal',
        'CGC',
        ['grade:9.4'],
        'CGC 9.4 comic'
      );
      expect(factors.hasGrade).toBe(true);
      expect(factors.hasConditionState).toBe(true);
      expect(factors.hasGradingCompany).toBe(true);
    });

    it('should detect numeric grade from patterns', () => {
      const grade = { gradePoint: 9.4, gradeLetters: 'NM', gradeDescription: 'Near Mint' };
      const factors = buildConfidenceFactors(
        grade,
        null,
        'unknown',
        'unknown',
        'unknown',
        ['9.4'],
        'grade 9.4'
      );
      expect(factors.isNumericGrade).toBe(true);
    });
  });

  describe('explainConfidence', () => {
    it('should explain confidence factors', () => {
      const factors: ConfidenceFactors = {
        hasGrade: true,
        isNumericGrade: true,
        hasConditionState: false,
        hasLabelType: false,
        hasGradingCompany: false,
        hasRange: false,
        multipleGradesFound: false,
        textLength: 10,
      };
      const explanations = explainConfidence(factors);
      expect(explanations).toContain('Grade found');
      expect(explanations).toContain('Numeric grade (high precision)');
    });
  });

  describe('isHighConfidence', () => {
    it('should return true for high', () => {
      expect(isHighConfidence('high')).toBe(true);
    });

    it('should return false for medium/low', () => {
      expect(isHighConfidence('medium')).toBe(false);
      expect(isHighConfidence('low')).toBe(false);
    });
  });

  describe('isAcceptableConfidence', () => {
    it('should return true for high and medium', () => {
      expect(isAcceptableConfidence('high')).toBe(true);
      expect(isAcceptableConfidence('medium')).toBe(true);
    });

    it('should return false for low', () => {
      expect(isAcceptableConfidence('low')).toBe(false);
    });
  });
});
