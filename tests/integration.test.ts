/**
 * Integration tests for comic-grade-parser.
 * Tests real-world scenarios and complete workflows.
 */

import { describe, it, expect } from 'vitest';
import {
  parse,
  parseGrade,
  parseGradePoint,
  parseMany,
  filterSuccessful,
  gradeFromPoint,
  detectLabelType,
  detectCondition,
  parseGradeRange,
  detectGradingCompany,
  formatGrade,
  getAllGradePoints,
  GRADE_POINT_MAP,
  ABBREVIATION_TO_GRADE,
} from '../src/index.js';

describe('Integration Tests', () => {
  describe('Real-world eBay listing titles', () => {
    const listings = [
      {
        title: 'Amazing Spider-Man #300 CGC 9.8 White Pages 1st Venom McFarlane',
        expectedGrade: 9.8,
        expectedCondition: 'slabbed',
        expectedLabel: 'Universal',
      },
      {
        title: 'Batman #1 CGC Signature Series 9.6 Signed by Jim Lee',
        expectedGrade: 9.6,
        expectedCondition: 'slabbed',
        expectedLabel: 'Signature Series',
      },
      {
        title: 'X-Men #1 (1963) CGC 6.5 Restored C-2 Purple Label',
        expectedGrade: 6.5,
        expectedCondition: 'slabbed',
        expectedLabel: 'Restored',
      },
      {
        title: 'Incredible Hulk #181 Raw VF+ First Wolverine',
        expectedGrade: 8.5,
        expectedCondition: 'raw',
        expectedLabel: 'Unknown',
      },
      {
        title: 'Detective Comics #27 CBCS 4.0 1st Batman Golden Age',
        expectedGrade: 4.0,
        expectedCondition: 'slabbed',
        expectedLabel: 'Unknown', // CBCS doesn't trigger CGC label detection
      },
      {
        title: 'Action Comics #1 PGX 2.0 Holy Grail Superman',
        expectedGrade: 2.0,
        expectedCondition: 'slabbed',
        expectedLabel: 'Unknown',
      },
      {
        title: 'Spawn #1 Near Mint/Mint Todd McFarlane Image Comics',
        expectedGrade: 9.8,
        expectedCondition: 'unknown',
        expectedLabel: 'Unknown',
      },
      {
        title: 'Walking Dead #1 VF/NM condition raw ungraded',
        expectedGrade: 9.0,
        expectedCondition: 'raw',
        expectedLabel: 'Unknown',
      },
    ];

    for (const listing of listings) {
      it(`should parse: ${listing.title.substring(0, 50)}...`, () => {
        const result = parse(listing.title);
        expect(result.success).toBe(true);
        expect(result.grade?.gradePoint).toBe(listing.expectedGrade);
        expect(result.condition).toBe(listing.expectedCondition);
        expect(result.labelType).toBe(listing.expectedLabel);
      });
    }
  });

  describe('Complete grade scale coverage', () => {
    const gradeTests = [
      { input: '10.0', expected: 10.0 },
      { input: 'Gem Mint', expected: 10.0 },
      { input: 'GM', expected: 10.0 },
      { input: '9.9', expected: 9.9 },
      { input: 'Mint', expected: 9.9 },
      { input: '9.8', expected: 9.8 },
      { input: 'NM/M', expected: 9.8 },
      { input: 'Near Mint/Mint', expected: 9.8 },
      { input: '9.6', expected: 9.6 },
      { input: 'NM+', expected: 9.6 },
      { input: '9.4', expected: 9.4 },
      { input: 'NM', expected: 9.4 },
      { input: 'Near Mint', expected: 9.4 },
      { input: '9.2', expected: 9.2 },
      { input: 'NM-', expected: 9.2 },
      { input: '9.0', expected: 9.0 },
      { input: 'VF/NM', expected: 9.0 },
      { input: '8.5', expected: 8.5 },
      { input: 'VF+', expected: 8.5 },
      { input: '8.0', expected: 8.0 },
      { input: 'VF', expected: 8.0 },
      { input: 'Very Fine', expected: 8.0 },
      { input: '7.5', expected: 7.5 },
      { input: 'VF-', expected: 7.5 },
      { input: '7.0', expected: 7.0 },
      { input: 'FN/VF', expected: 7.0 },
      { input: '6.5', expected: 6.5 },
      { input: 'FN+', expected: 6.5 },
      { input: '6.0', expected: 6.0 },
      { input: 'FN', expected: 6.0 },
      { input: 'Fine', expected: 6.0 },
      { input: '5.5', expected: 5.5 },
      { input: 'FN-', expected: 5.5 },
      { input: '5.0', expected: 5.0 },
      { input: 'VG/FN', expected: 5.0 },
      { input: '4.5', expected: 4.5 },
      { input: 'VG+', expected: 4.5 },
      { input: '4.0', expected: 4.0 },
      { input: 'VG', expected: 4.0 },
      { input: 'Very Good', expected: 4.0 },
      { input: '3.5', expected: 3.5 },
      { input: 'VG-', expected: 3.5 },
      { input: '3.0', expected: 3.0 },
      { input: 'GD/VG', expected: 3.0 },
      { input: '2.5', expected: 2.5 },
      { input: 'GD+', expected: 2.5 },
      { input: '2.0', expected: 2.0 },
      { input: 'GD', expected: 2.0 },
      { input: 'Good', expected: 2.0 },
      { input: '1.8', expected: 1.8 },
      { input: 'GD-', expected: 1.8 },
      { input: '1.5', expected: 1.5 },
      { input: 'FR/GD', expected: 1.5 },
      { input: '1.0', expected: 1.0 },
      { input: 'FR', expected: 1.0 },
      { input: 'Fair', expected: 1.0 },
      { input: '0.5', expected: 0.5 },
      { input: 'PR', expected: 0.5 },
      { input: 'Poor', expected: 0.5 },
    ];

    for (const test of gradeTests) {
      it(`should parse "${test.input}" as ${test.expected}`, () => {
        expect(parseGradePoint(test.input)).toBe(test.expected);
      });
    }
  });

  describe('Grade range workflows', () => {
    it('should parse and analyze grade ranges', () => {
      const result = parse('Comic is in VF-NM condition approximately');

      expect(result.success).toBe(true);
      expect(result.gradeRange).not.toBeNull();
      expect(result.gradeRange?.low.gradePoint).toBe(8.0);
      expect(result.gradeRange?.high.gradePoint).toBe(9.4);

      // Should still detect a primary grade
      expect(result.grade).not.toBeNull();
    });

    it('should work with numeric ranges', () => {
      const range = parseGradeRange('Grade estimate: 6.0-8.0');
      expect(range).not.toBeNull();
      expect(range?.low.gradePoint).toBe(6.0);
      expect(range?.high.gradePoint).toBe(8.0);
    });
  });

  describe('Batch processing workflow', () => {
    it('should process batch and filter results', () => {
      const listings = [
        'CGC 9.8 Spider-Man',
        'Batman #1 first print',
        'NM+ X-Men',
        'Superman comic lot',
        'VF Wonder Woman',
        'Hulk issue',
      ];

      const results = parseMany(listings);
      expect(results).toHaveLength(6);

      const successful = filterSuccessful(results);
      expect(successful).toHaveLength(3);

      const grades = successful.map((r) => r.grade?.gradePoint);
      expect(grades).toContain(9.8);
      expect(grades).toContain(9.6);
      expect(grades).toContain(8.0);
    });
  });

  describe('Constants and lookups', () => {
    it('should have consistent GRADE_POINT_MAP and ABBREVIATION_TO_GRADE', () => {
      // Every abbreviation should map to a valid grade point
      for (const [abbrev, point] of Object.entries(ABBREVIATION_TO_GRADE)) {
        expect(GRADE_POINT_MAP[point]).toBeDefined();
        expect(GRADE_POINT_MAP[point]?.abbreviation).toBe(abbrev);
      }
    });

    it('should have all grade points accessible', () => {
      const allPoints = getAllGradePoints();
      expect(allPoints).toHaveLength(25);

      // Verify each can create a grade
      for (const point of allPoints) {
        const grade = gradeFromPoint(point);
        expect(grade).not.toBeNull();
        expect(grade?.gradePoint).toBe(point);
      }
    });
  });

  describe('Formatting workflow', () => {
    it('should format grades consistently', () => {
      const grade = parseGrade('CGC 9.8');
      expect(grade).not.toBeNull();

      const formatted = formatGrade(grade!);
      expect(formatted).toBe('9.8 (NM/M) - Near Mint/Mint');
    });
  });

  describe('Grading company detection', () => {
    it('should detect different grading companies', () => {
      expect(detectGradingCompany('CGC 9.8')).toBe('CGC');
      expect(detectGradingCompany('CBCS 9.6')).toBe('CBCS');
      expect(detectGradingCompany('PGX 9.4')).toBe('PGX');
      expect(detectGradingCompany('raw copy')).toBeNull();
    });
  });

  describe('Edge cases and malformed input', () => {
    it('should handle mixed case gracefully', () => {
      expect(parseGradePoint('cGc 9.8')).toBe(9.8);
      expect(parseGradePoint('nEaR mInT')).toBe(9.4);
      expect(parseGradePoint('vF/Nm')).toBe(9.0);
    });

    it('should handle extra whitespace', () => {
      expect(parseGradePoint('  CGC   9.8   ')).toBe(9.8);
      expect(parseGradePoint('Near   Mint')).toBe(9.4);
    });

    it('should handle grades in various contexts', () => {
      expect(parseGradePoint('Grade: 9.8')).toBe(9.8);
      expect(parseGradePoint('Condition: NM+')).toBe(9.6);
      expect(parseGradePoint('(VF/NM)')).toBe(9.0);
      expect(parseGradePoint('[8.5]')).toBe(8.5);
    });
  });

  describe('Complete parse result structure', () => {
    it('should return complete structure for successful parse', () => {
      const result = parse('Amazing Spider-Man CGC SS 9.8 signed Stan Lee');

      // All fields should be present
      expect(result).toHaveProperty('grade');
      expect(result).toHaveProperty('gradeRange');
      expect(result).toHaveProperty('labelType');
      expect(result).toHaveProperty('condition');
      expect(result).toHaveProperty('confidence');
      expect(result).toHaveProperty('originalText');
      expect(result).toHaveProperty('success');

      // Grade structure
      expect(result.grade).toHaveProperty('gradePoint');
      expect(result.grade).toHaveProperty('gradeAbbreviation');
      expect(result.grade).toHaveProperty('gradeDescription');

      // Confidence structure
      expect(result.confidence).toHaveProperty('level');
      expect(result.confidence).toHaveProperty('score');
      expect(result.confidence).toHaveProperty('reasons');
    });

    it('should return complete structure for failed parse', () => {
      const result = parse('Spider-Man comic book');

      expect(result.success).toBe(false);
      expect(result.grade).toBeNull();
      expect(result.gradeRange).toBeNull();
      expect(result.confidence.level).toBe('low');
    });
  });

  describe('Label type priority', () => {
    it('should prioritize specific labels over generic CGC', () => {
      // SS should win over generic CGC
      expect(detectLabelType('CGC SS')).toBe('Signature Series');
      // Restored should win over generic CGC
      expect(detectLabelType('CGC Restored')).toBe('Restored');
      // Qualified should win
      expect(detectLabelType('CGC Qualified')).toBe('Qualified');
    });
  });

  describe('Condition priority', () => {
    it('should prioritize explicit raw over slabbed context', () => {
      // "raw" explicitly stated should override other indicators
      expect(detectCondition('raw CGC style holder')).toBe('raw');
      expect(detectCondition('ungraded CBCS competitor')).toBe('raw');
    });
  });
});
