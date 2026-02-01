/**
 * Tests for types.ts
 */

import { describe, it, expect } from 'vitest';
import { DEFAULT_PARSER_OPTIONS } from '../src/types.js';
import type {
  ComicGrade,
  GradeRange,
  LabelType,
  ConditionState,
  GradingCompany,
  ConfidenceLevel,
  ParseResult,
  GradeDefinition,
  ParserOptions,
} from '../src/types.js';

describe('types', () => {
  describe('DEFAULT_PARSER_OPTIONS', () => {
    it('should have detectRanges enabled by default', () => {
      expect(DEFAULT_PARSER_OPTIONS.detectRanges).toBe(true);
    });

    it('should have detectLabels enabled by default', () => {
      expect(DEFAULT_PARSER_OPTIONS.detectLabels).toBe(true);
    });

    it('should have detectCondition enabled by default', () => {
      expect(DEFAULT_PARSER_OPTIONS.detectCondition).toBe(true);
    });

    it('should have caseSensitive disabled by default', () => {
      expect(DEFAULT_PARSER_OPTIONS.caseSensitive).toBe(false);
    });

    it('should have all required properties', () => {
      expect(DEFAULT_PARSER_OPTIONS).toHaveProperty('detectRanges');
      expect(DEFAULT_PARSER_OPTIONS).toHaveProperty('detectLabels');
      expect(DEFAULT_PARSER_OPTIONS).toHaveProperty('detectCondition');
      expect(DEFAULT_PARSER_OPTIONS).toHaveProperty('caseSensitive');
    });
  });

  describe('type structures', () => {
    it('should allow valid ComicGrade structure', () => {
      const grade: ComicGrade = {
        gradePoint: 9.4,
        gradeLetters: 'NM',
        gradeDescription: 'Near Mint',
      };
      expect(grade.gradePoint).toBe(9.4);
      expect(grade.gradeLetters).toBe('NM');
      expect(grade.gradeDescription).toBe('Near Mint');
    });

    it('should allow valid GradeRange structure', () => {
      const range: GradeRange = {
        low: { gradePoint: 4.0, gradeLetters: 'VG', gradeDescription: 'Very Good' },
        high: { gradePoint: 6.0, gradeLetters: 'FN', gradeDescription: 'Fine' },
      };
      expect(range.low.gradePoint).toBe(4.0);
      expect(range.high.gradePoint).toBe(6.0);
    });

    it('should allow valid LabelType values', () => {
      const labelTypes: LabelType[] = ['universal', 'signature', 'qualified', 'restored', 'conserved', 'unknown'];
      expect(labelTypes).toHaveLength(6);
    });

    it('should allow valid ConditionState values', () => {
      const states: ConditionState[] = ['raw', 'slabbed', 'unknown'];
      expect(states).toHaveLength(3);
    });

    it('should allow valid GradingCompany values', () => {
      const companies: GradingCompany[] = ['CGC', 'CBCS', 'PGX', 'unknown'];
      expect(companies).toHaveLength(4);
    });

    it('should allow valid ConfidenceLevel values', () => {
      const levels: ConfidenceLevel[] = ['high', 'medium', 'low'];
      expect(levels).toHaveLength(3);
    });

    it('should allow valid ParseResult structure', () => {
      const result: ParseResult = {
        grade: null,
        gradeRange: null,
        conditionState: 'unknown',
        labelType: 'unknown',
        gradingCompany: 'unknown',
        confidence: 'low',
        originalText: 'test',
        matchedPatterns: [],
      };
      expect(result.originalText).toBe('test');
      expect(result.confidence).toBe('low');
    });

    it('should allow valid GradeDefinition structure', () => {
      const def: GradeDefinition = {
        gradePoint: 9.4,
        abbreviation: 'NM',
        description: 'Near Mint',
        patterns: [/\bNM\b/],
      };
      expect(def.gradePoint).toBe(9.4);
      expect(def.patterns).toHaveLength(1);
    });

    it('should allow valid ParserOptions structure', () => {
      const options: ParserOptions = {
        detectRanges: true,
        detectLabels: false,
        detectCondition: true,
        caseSensitive: false,
      };
      expect(options.detectRanges).toBe(true);
      expect(options.detectLabels).toBe(false);
    });

    it('should allow partial ParserOptions', () => {
      const options: ParserOptions = {
        detectRanges: true,
      };
      expect(options.detectRanges).toBe(true);
      expect(options.detectLabels).toBeUndefined();
    });
  });
});
