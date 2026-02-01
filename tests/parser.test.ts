/**
 * Tests for parser.ts
 */

import { describe, it, expect } from 'vitest';
import {
  ComicGradeParser,
  parse,
  quickParse,
  hasGrade,
  createParser,
} from '../src/parser.js';

describe('parser', () => {
  describe('ComicGradeParser class', () => {
    it('should create parser with default options', () => {
      const parser = new ComicGradeParser();
      expect(parser).toBeDefined();
    });

    it('should create parser with custom options', () => {
      const parser = new ComicGradeParser({ detectRanges: false });
      expect(parser).toBeDefined();
    });

    describe('parse', () => {
      it('should parse CGC graded comic', () => {
        const parser = new ComicGradeParser();
        const result = parser.parse('CGC 9.8 Spider-Man #300');
        expect(result.grade?.gradePoint).toBe(9.8);
        expect(result.gradingCompany).toBe('CGC');
        expect(result.conditionState).toBe('slabbed');
      });

      it('should parse raw comic', () => {
        const parser = new ComicGradeParser();
        const result = parser.parse('Spider-Man #300 VF raw');
        expect(result.grade?.gradePoint).toBe(8.0);
        expect(result.conditionState).toBe('raw');
      });

      it('should return empty result for empty string', () => {
        const parser = new ComicGradeParser();
        const result = parser.parse('');
        expect(result.grade).toBeNull();
        expect(result.confidence).toBe('low');
      });

      it('should detect signature series', () => {
        const parser = new ComicGradeParser();
        const result = parser.parse('CGC 9.8 Signature Series');
        expect(result.labelType).toBe('signature');
      });
    });

    describe('parseGrade', () => {
      it('should extract just the grade', () => {
        const parser = new ComicGradeParser();
        const grade = parser.parseGrade('CGC 9.8');
        expect(grade?.gradePoint).toBe(9.8);
      });
    });

    describe('hasGrade', () => {
      it('should return true when grade present', () => {
        const parser = new ComicGradeParser();
        expect(parser.hasGrade('CGC 9.8')).toBe(true);
      });

      it('should return false when no grade', () => {
        const parser = new ComicGradeParser();
        expect(parser.hasGrade('Spider-Man #300')).toBe(false);
      });
    });

    describe('findAllGrades', () => {
      it('should find multiple grades', () => {
        const parser = new ComicGradeParser();
        const grades = parser.findAllGrades('Between 8.0 and 9.0');
        expect(grades.length).toBeGreaterThanOrEqual(2);
      });
    });
  });

  describe('parse function', () => {
    it('should parse using default parser', () => {
      const result = parse('CGC 9.8');
      expect(result.grade?.gradePoint).toBe(9.8);
    });

    it('should include original text', () => {
      const result = parse('CGC 9.8');
      expect(result.originalText).toBe('CGC 9.8');
    });
  });

  describe('quickParse function', () => {
    it('should return just the grade', () => {
      const grade = quickParse('CGC 9.8');
      expect(grade?.gradePoint).toBe(9.8);
    });

    it('should return null for no grade', () => {
      expect(quickParse('Spider-Man #300')).toBeNull();
    });
  });

  describe('hasGrade function', () => {
    it('should return true when grade present', () => {
      expect(hasGrade('CGC 9.8')).toBe(true);
    });

    it('should return false when no grade', () => {
      expect(hasGrade('Spider-Man #300')).toBe(false);
    });
  });

  describe('createParser function', () => {
    it('should create custom parser', () => {
      const parser = createParser({ detectRanges: false });
      expect(parser).toBeInstanceOf(ComicGradeParser);
    });
  });

  describe('integration scenarios', () => {
    it('should parse eBay-style listing title', () => {
      const result = parse('Amazing Spider-Man #300 CGC 9.8 White Pages 1st Venom');
      expect(result.grade?.gradePoint).toBe(9.8);
      expect(result.gradingCompany).toBe('CGC');
      expect(result.confidence).not.toBe('low');
    });

    it('should parse CBCS comic', () => {
      const result = parse('Batman #1 CBCS 8.5');
      expect(result.grade?.gradePoint).toBe(8.5);
      expect(result.gradingCompany).toBe('CBCS');
    });

    it('should parse restored comic', () => {
      const result = parse('Action Comics #1 CGC 4.0 Restored');
      expect(result.grade?.gradePoint).toBe(4.0);
      expect(result.labelType).toBe('restored');
    });
  });
});
