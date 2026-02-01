/**
 * Tests for main parser module.
 */

import { describe, it, expect } from 'vitest';
import {
  parse,
  parseGrade,
  parseGradePoint,
  parseMany,
  filterSuccessful,
} from '../src/parser.js';

describe('parser module', () => {
  describe('parse', () => {
    describe('basic parsing', () => {
      it('should parse CGC numeric grade', () => {
        const result = parse('Amazing Spider-Man #300 CGC 9.8 White Pages');
        expect(result.success).toBe(true);
        expect(result.grade?.gradePoint).toBe(9.8);
        expect(result.grade?.gradeAbbreviation).toBe('NM/M');
        expect(result.condition).toBe('slabbed');
        expect(result.labelType).toBe('Universal');
      });

      it('should parse abbreviation grade', () => {
        const result = parse('Comic book NM+ condition');
        expect(result.success).toBe(true);
        expect(result.grade?.gradePoint).toBe(9.6);
        expect(result.grade?.gradeAbbreviation).toBe('NM+');
      });

      it('should parse full name grade', () => {
        const result = parse('Very Fine copy');
        expect(result.success).toBe(true);
        expect(result.grade?.gradePoint).toBe(8.0);
      });

      it('should include original text', () => {
        const result = parse('  CGC 9.8  ');
        expect(result.originalText).toBe('CGC 9.8');
      });
    });

    describe('empty/invalid input', () => {
      it('should handle empty string', () => {
        const result = parse('');
        expect(result.success).toBe(false);
        expect(result.grade).toBeNull();
        expect(result.confidence.level).toBe('low');
      });

      it('should handle whitespace only', () => {
        const result = parse('   ');
        expect(result.success).toBe(false);
        expect(result.grade).toBeNull();
      });

      it('should handle null', () => {
        const result = parse(null as unknown as string);
        expect(result.success).toBe(false);
      });

      it('should handle undefined', () => {
        const result = parse(undefined as unknown as string);
        expect(result.success).toBe(false);
      });

      it('should handle non-string', () => {
        const result = parse(123 as unknown as string);
        expect(result.success).toBe(false);
      });
    });

    describe('no grade found', () => {
      it('should return success false when no grade found', () => {
        const result = parse('Spider-Man #1 First appearance');
        expect(result.success).toBe(false);
        expect(result.grade).toBeNull();
      });
    });

    describe('options', () => {
      it('should respect detectLabelType option', () => {
        const withLabel = parse('CGC SS 9.8', { detectLabelType: true });
        expect(withLabel.labelType).toBe('Signature Series');

        const withoutLabel = parse('CGC SS 9.8', { detectLabelType: false });
        expect(withoutLabel.labelType).toBe('Unknown');
      });

      it('should respect detectCondition option', () => {
        const withCondition = parse('CGC 9.8', { detectCondition: true });
        expect(withCondition.condition).toBe('slabbed');

        const withoutCondition = parse('CGC 9.8', { detectCondition: false });
        expect(withoutCondition.condition).toBe('unknown');
      });

      it('should respect parseRanges option', () => {
        const withRanges = parse('VF-NM condition', { parseRanges: true });
        expect(withRanges.gradeRange).not.toBeNull();

        const withoutRanges = parse('VF-NM condition', { parseRanges: false });
        expect(withoutRanges.gradeRange).toBeNull();
      });

      it('should respect includeConfidence option', () => {
        const withConfidence = parse('CGC 9.8', { includeConfidence: true });
        expect(withConfidence.confidence.reasons.length).toBeGreaterThan(0);

        const withoutConfidence = parse('CGC 9.8', { includeConfidence: false });
        expect(withoutConfidence.confidence.level).toBe('medium');
        expect(withoutConfidence.confidence.reasons).toEqual([]);
      });

      it('should handle all options combined', () => {
        const result = parse('CGC SS 9.8 VF-NM', {
          detectLabelType: false,
          detectCondition: false,
          parseRanges: false,
          includeConfidence: false,
        });
        expect(result.labelType).toBe('Unknown');
        expect(result.condition).toBe('unknown');
        expect(result.gradeRange).toBeNull();
        expect(result.confidence.reasons).toEqual([]);
      });
    });

    describe('complete detection', () => {
      it('should detect signature series', () => {
        const result = parse('CGC Signature Series 9.8 signed Stan Lee');
        expect(result.labelType).toBe('Signature Series');
        expect(result.condition).toBe('slabbed');
      });

      it('should detect restored', () => {
        const result = parse('CGC Restored 8.0 C-2');
        expect(result.labelType).toBe('Restored');
      });

      it('should detect raw condition', () => {
        const result = parse('Raw NM copy');
        expect(result.condition).toBe('raw');
      });

      it('should parse grade ranges', () => {
        const result = parse('Comic in VF-NM condition');
        expect(result.gradeRange).not.toBeNull();
        expect(result.gradeRange?.low.gradePoint).toBe(8.0);
        expect(result.gradeRange?.high.gradePoint).toBe(9.4);
      });
    });

    describe('confidence scoring', () => {
      it('should have high confidence for CGC numeric grade', () => {
        const result = parse('CGC 9.8 White Pages');
        expect(result.confidence.level).toBe('high');
      });

      it('should have lower confidence for ambiguous text', () => {
        const result = parse('maybe NM probably VF');
        expect(['medium', 'low']).toContain(result.confidence.level);
      });
    });
  });

  describe('parseGrade', () => {
    it('should return just the grade', () => {
      const grade = parseGrade('CGC 9.8');
      expect(grade).not.toBeNull();
      expect(grade?.gradePoint).toBe(9.8);
    });

    it('should return null for no grade', () => {
      const grade = parseGrade('Spider-Man #1');
      expect(grade).toBeNull();
    });
  });

  describe('parseGradePoint', () => {
    it('should return just the numeric grade', () => {
      expect(parseGradePoint('CGC 9.8')).toBe(9.8);
      expect(parseGradePoint('NM+')).toBe(9.6);
      expect(parseGradePoint('Very Fine')).toBe(8.0);
    });

    it('should return null for no grade', () => {
      expect(parseGradePoint('Spider-Man #1')).toBeNull();
    });
  });

  describe('parseMany', () => {
    it('should parse multiple texts', () => {
      const texts = ['CGC 9.8', 'NM+ copy', 'Spider-Man #1', 'VF condition'];
      const results = parseMany(texts);

      expect(results).toHaveLength(4);
      expect(results[0]?.success).toBe(true);
      expect(results[1]?.success).toBe(true);
      expect(results[2]?.success).toBe(false);
      expect(results[3]?.success).toBe(true);
    });

    it('should handle empty array', () => {
      const results = parseMany([]);
      expect(results).toEqual([]);
    });

    it('should pass options to all parses', () => {
      const texts = ['CGC SS 9.8', 'CBCS 9.4'];
      const results = parseMany(texts, { detectLabelType: false });

      expect(results[0]?.labelType).toBe('Unknown');
      expect(results[1]?.labelType).toBe('Unknown');
    });
  });

  describe('filterSuccessful', () => {
    it('should filter to only successful parses', () => {
      const results = parseMany(['CGC 9.8', 'Spider-Man #1', 'NM+']);
      const successful = filterSuccessful(results);

      expect(successful).toHaveLength(2);
      expect(successful.every((r) => r.success)).toBe(true);
    });

    it('should handle empty array', () => {
      expect(filterSuccessful([])).toEqual([]);
    });

    it('should handle all failures', () => {
      const results = parseMany(['Spider-Man', 'Batman', 'X-Men']);
      const successful = filterSuccessful(results);
      expect(successful).toHaveLength(0);
    });
  });
});
