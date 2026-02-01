/**
 * Main parser - combines all parsing functionality
 */

import type {
  ComicGrade,
  GradeRange,
  ConditionState,
  LabelType,
  GradingCompany,
  ConfidenceLevel,
  ParseResult,
  ParserOptions,
} from './types.js';
import { DEFAULT_PARSER_OPTIONS } from './types.js';
import { parseGrade, findAllGrades } from './grade.js';
import { detectLabelType, detectGradingCompany, getMatchedLabelPatterns } from './label-detector.js';
import { detectConditionState, getMatchedRawPatterns, getMatchedSlabbedPatterns } from './condition-detector.js';
import { parseRange, parseRangeWithDetails } from './range-parser.js';
import { calculateConfidence, buildConfidenceFactors } from './confidence.js';

/**
 * Main comic grade parser class
 */
export class ComicGradeParser {
  private readonly options: Required<ParserOptions>;

  constructor(options: ParserOptions = {}) {
    this.options = { ...DEFAULT_PARSER_OPTIONS, ...options };
  }

  /**
   * Parse comic grade information from text
   */
  parse(text: string): ParseResult {
    if (!text || typeof text !== 'string') {
      return this.createEmptyResult('');
    }

    const normalizedText = this.options.caseSensitive ? text : text;
    const matchedPatterns: string[] = [];

    // Parse grade
    const grade = parseGrade(normalizedText);
    if (grade) {
      matchedPatterns.push(`grade:${grade.gradeLetters}`);
    }

    // Parse grade range
    let gradeRange: GradeRange | null = null;
    if (this.options.detectRanges) {
      const rangeResult = parseRangeWithDetails(normalizedText);
      gradeRange = rangeResult.range;
      if (rangeResult.matchedPattern) {
        matchedPatterns.push(`range:${rangeResult.matchedPattern}`);
      }
    }

    // Detect condition state
    let conditionState: ConditionState = 'unknown';
    if (this.options.detectCondition) {
      conditionState = detectConditionState(normalizedText);
      matchedPatterns.push(...getMatchedRawPatterns(normalizedText).map((p) => `raw:${p}`));
      matchedPatterns.push(...getMatchedSlabbedPatterns(normalizedText).map((p) => `slabbed:${p}`));
    }

    // Detect label type
    let labelType: LabelType = 'unknown';
    let gradingCompany: GradingCompany = 'unknown';
    if (this.options.detectLabels) {
      labelType = detectLabelType(normalizedText);
      gradingCompany = detectGradingCompany(normalizedText);
      matchedPatterns.push(...getMatchedLabelPatterns(normalizedText));
    }

    // Calculate confidence
    const factors = buildConfidenceFactors(
      grade,
      gradeRange,
      conditionState,
      labelType,
      gradingCompany,
      matchedPatterns,
      text
    );
    const confidence = calculateConfidence(factors);

    return {
      grade,
      gradeRange,
      conditionState,
      labelType,
      gradingCompany,
      confidence,
      originalText: text,
      matchedPatterns,
    };
  }

  /**
   * Quick parse - just extract the grade
   */
  parseGrade(text: string): ComicGrade | null {
    return parseGrade(text);
  }

  /**
   * Check if text contains a grade
   */
  hasGrade(text: string): boolean {
    return parseGrade(text) !== null;
  }

  /**
   * Find all grades in text
   */
  findAllGrades(text: string): ComicGrade[] {
    return findAllGrades(text).map((r) => r.grade);
  }

  /**
   * Create an empty parse result
   */
  private createEmptyResult(originalText: string): ParseResult {
    return {
      grade: null,
      gradeRange: null,
      conditionState: 'unknown',
      labelType: 'unknown',
      gradingCompany: 'unknown',
      confidence: 'low',
      originalText,
      matchedPatterns: [],
    };
  }
}

/**
 * Default parser instance
 */
const defaultParser = new ComicGradeParser();

/**
 * Parse comic grade information from text (using default parser)
 */
export function parse(text: string): ParseResult {
  return defaultParser.parse(text);
}

/**
 * Quick parse - just extract the grade (using default parser)
 */
export function quickParse(text: string): ComicGrade | null {
  return defaultParser.parseGrade(text);
}

/**
 * Check if text contains a grade (using default parser)
 */
export function hasGrade(text: string): boolean {
  return defaultParser.hasGrade(text);
}

/**
 * Create a custom parser with specific options
 */
export function createParser(options: ParserOptions): ComicGradeParser {
  return new ComicGradeParser(options);
}
