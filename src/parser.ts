/**
 * Main comic grade parser.
 */

import type { ParseResult, ParseOptions, ComicGrade } from './types';
import { parseGradeFromText } from './grade';
import { detectLabelType } from './label-detector';
import { detectCondition } from './condition-detector';
import { parseGradeRange } from './range-parser';
import { calculateConfidence } from './confidence';

/**
 * Default parse options
 */
const DEFAULT_OPTIONS: Required<ParseOptions> = {
  detectLabelType: true,
  detectCondition: true,
  parseRanges: true,
  includeConfidence: true,
};

/**
 * Parse comic grade information from text.
 *
 * @param text - The text to parse (e.g., eBay listing title)
 * @param options - Parsing options
 * @returns Complete parse result with grade, label type, condition, and confidence
 *
 * @example
 * ```typescript
 * const result = parse("Amazing Spider-Man #300 CGC 9.8 White Pages");
 * // result.grade.gradePoint = 9.8
 * // result.condition = 'slabbed'
 * // result.labelType = 'Universal'
 * ```
 */
export function parse(text: string, options: ParseOptions = {}): ParseResult {
  const opts = { ...DEFAULT_OPTIONS, ...options };

  // Handle empty/invalid input
  if (!text || typeof text !== 'string') {
    return createEmptyResult('', opts);
  }

  const trimmed = text.trim();
  if (trimmed === '') {
    return createEmptyResult('', opts);
  }

  // Parse grade
  const grade = parseGradeFromText(trimmed);

  // Parse grade range (if enabled and no single grade found, or as additional info)
  let gradeRange = null;
  if (opts.parseRanges) {
    gradeRange = parseGradeRange(trimmed);
  }

  // Detect label type
  const labelType = opts.detectLabelType ? detectLabelType(trimmed) : 'Unknown';

  // Detect condition
  const condition = opts.detectCondition ? detectCondition(trimmed) : 'unknown';

  // Calculate confidence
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

/**
 * Create an empty/failed parse result
 */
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
