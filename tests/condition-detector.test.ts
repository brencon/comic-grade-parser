/**
 * Tests for condition-detector.ts
 */

import { describe, it, expect } from 'vitest';
import {
  detectConditionState,
  detectCondition,
  isRaw,
  isSlabbed,
  countRawIndicators,
  countSlabbedIndicators,
  getMatchedRawPatterns,
  getMatchedSlabbedPatterns,
} from '../src/condition-detector.js';

describe('condition-detector', () => {
  describe('isRaw', () => {
    it('should detect raw indicators', () => {
      expect(isRaw('raw copy')).toBe(true);
      expect(isRaw('ungraded')).toBe(true);
    });

    it('should return false for no raw indicators', () => {
      expect(isRaw('CGC 9.8')).toBe(false);
    });

    it('should return false for empty/null', () => {
      expect(isRaw('')).toBe(false);
      expect(isRaw(null as unknown as string)).toBe(false);
    });
  });

  describe('isSlabbed', () => {
    it('should detect slabbed indicators', () => {
      expect(isSlabbed('CGC 9.8')).toBe(true);
      expect(isSlabbed('slabbed')).toBe(true);
      expect(isSlabbed('graded')).toBe(true);
    });

    it('should return false for no slabbed indicators', () => {
      expect(isSlabbed('Spider-Man #300')).toBe(false);
    });
  });

  describe('countRawIndicators', () => {
    it('should count raw indicators', () => {
      expect(countRawIndicators('raw ungraded')).toBeGreaterThanOrEqual(1);
    });

    it('should return 0 for no indicators', () => {
      expect(countRawIndicators('CGC 9.8')).toBe(0);
    });
  });

  describe('countSlabbedIndicators', () => {
    it('should count slabbed indicators', () => {
      expect(countSlabbedIndicators('CGC graded')).toBeGreaterThanOrEqual(1);
    });

    it('should return 0 for no indicators', () => {
      expect(countSlabbedIndicators('Spider-Man #300')).toBe(0);
    });
  });

  describe('getMatchedRawPatterns', () => {
    it('should return matched raw patterns', () => {
      const patterns = getMatchedRawPatterns('raw copy');
      expect(patterns.length).toBeGreaterThan(0);
    });

    it('should return empty for no matches', () => {
      expect(getMatchedRawPatterns('CGC 9.8')).toHaveLength(0);
    });
  });

  describe('getMatchedSlabbedPatterns', () => {
    it('should return matched slabbed patterns', () => {
      const patterns = getMatchedSlabbedPatterns('CGC 9.8');
      expect(patterns.length).toBeGreaterThan(0);
    });

    it('should return empty for no matches', () => {
      expect(getMatchedSlabbedPatterns('Spider-Man')).toHaveLength(0);
    });
  });

  describe('detectConditionState', () => {
    it('should detect raw condition', () => {
      expect(detectConditionState('raw copy')).toBe('raw');
    });

    it('should detect slabbed condition', () => {
      expect(detectConditionState('CGC 9.8')).toBe('slabbed');
    });

    it('should return unknown for ambiguous', () => {
      expect(detectConditionState('Spider-Man #300')).toBe('unknown');
    });

    it('should prioritize raw when both present', () => {
      expect(detectConditionState('CGC raw')).toBe('raw');
    });
  });

  describe('detectCondition', () => {
    it('should return full detection result', () => {
      const result = detectCondition('CGC 9.8');
      expect(result.conditionState).toBe('slabbed');
      expect(result.slabbedIndicators).toBeGreaterThan(0);
    });
  });
});
