/**
 * Main comic grade parser.
 */

import type { ParseResult, ParseOptions, ComicGrade } from './types';
import { parseGradeFromText } from './grade';
import { detectLabelType } from './label-detector';
import { detectCondition } from './condition-detector';
import { parseGradeRange } from './range-parser';
import { calculateConfidence } from './confidence';

const DEFAULT_OPTIONS: Required<ParseOptions> = {
  detectLabelType: true,
  detectCondition: true,
  parseRanges: true,
  includeConfidence: true,
};

/**
 * Parse comic grade information from text.
 */
export function parse(text: string, options: ParseOptions = {}): ParseResult {
  const opts = { ...DEFAULT_OPTIONS, ...options };

  if (!text || typeof text !== 'string') {
    return createEmptyResult('', opts);
  }

  const trimmed = text.trim();
  if (trimmed === '') {
    return createEmptyResult('', opts);
  }

  const grade = parseGradeFromText(trimmed);

  let gradeRange = null;
  if (opts.parseRanges) {
    gradeRange = parseGradeRange(trimmed);
  }

  const labelType = opts.detectLabelType ? detectLabelType(trimmed) : 'Unknown';
  const condition = opts.detectCondition ? detectCondition(trimmed) : 'unknown';

  const confidence = opts.includeConfidence
    ? calculateConfidence(trimmed, grade, gradeRange, condition)
    : { level: 'medium' as const, score: 0.5, reasons: [] };

  return {
    grade,
    gradeRange,
    labelType,
    condition,
    confidence,
    originalText: trimmed,
    success: grade !== null || gradeRange !== null,
  };
}

/**
 * Quick parse to just get the grade (no extras)
 */
export function parseGrade(text: string): ComicGrade | null {
  return parseGradeFromText(text);
}

/**
 * Quick parse to get numeric grade point
 */
export function parseGradePoint(text: string): number | null {
  const grade = parseGradeFromText(text);
  return grade ? grade.gradePoint : null;
}

function createEmptyResult(
  originalText: string,
  opts: Required<ParseOptions>
): ParseResult {
  return {
    grade: null,
    gradeRange: null,
    labelType: 'Unknown',
    condition: 'unknown',
    confidence: opts.includeConfidence
      ? { level: 'low', score: 0, reasons: ['Empty or invalid input'] }
      : { level: 'low', score: 0, reasons: [] },
    originalText,
    success: false,
  };
}

/**
 * Batch parse multiple texts
 */
export function parseMany(
  texts: string[],
  options: ParseOptions = {}
): ParseResult[] {
  return texts.map((text) => parse(text, options));
}

/**
 * Filter successful parses from batch results
 */
export function filterSuccessful(results: ParseResult[]): ParseResult[] {
  return results.filter((r) => r.success);
}
