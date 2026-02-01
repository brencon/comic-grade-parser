/**
 * Tests for types.ts
 */

import { describe, it, expect } from 'vitest';
import { DEFAULT_PARSER_OPTIONS } from '../src/types.js';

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
  });
});
