/**
 * Comic Grade Parser
 *
 * Parse and normalize comic book grades from text.
 * Supports CGC numeric grades, letter grades, and full names.
 *
 * @example
 * ```typescript
 * import { parse, parseGrade, parseGradePoint } from 'comic-grade-parser';
 *
 * // Full parse with all detection
 * const result = parse("Amazing Spider-Man #300 CGC 9.8 White Pages");
 * console.log(result.grade?.gradePoint); // 9.8
 * console.log(result.condition); // 'slabbed'
 *
 * // Quick grade extraction
 * const grade = parseGrade("NM+ condition");
 * console.log(grade?.gradeAbbreviation); // 'NM+'
 *
 * // Just the number
 * const point = parseGradePoint("Very Fine copy");
 * console.log(point); // 8.0
 * ```
 *
 * @packageDocumentation
 */

// === Main Parser ===
export { parse, parseGrade, parseGradePoint, parseMany, filterSuccessful } from './parser';

// === Grade Utilities ===
export {
  createGrade,
  gradeFromPoint,
  parseGradeFromText,
  gradeToObject,
  gradesEqual,
  compareGrades,
  isValidGradePoint,
  getAllGradePoints,
  formatGrade,
} from './grade';

// === Label Detection ===
export {
  detectLabelType,
  isCGCGraded,
  isSignatureSeries,
  isRestored,
  extractRestorationGrade,
} from './label-detector';

// === Condition Detection ===
export {
  detectCondition,
  isSlabbed,
  isRaw,
  detectGradingCompany,
} from './condition-detector';

// === Range Parsing ===
export {
  parseGradeRange,
  hasGradeRange,
  getRangeMidpoint,
  isGradeInRange,
} from './range-parser';

// === Confidence Scoring ===
export {
  calculateConfidence,
  analyzeConfidenceFactors,
  createHighConfidence,
  createLowConfidence,
} from './confidence';

// === Constants ===
export {
  GRADE_DEFINITIONS,
  LABEL_PATTERNS,
  CONDITION_PATTERNS,
  ABBREVIATION_TO_GRADE,
  GRADE_POINT_MAP,
} from './constants';

// === Types ===
export type {
  GradePoint,
  GradeAbbreviation,
  GradeDescription,
  CGCLabelType,
  ComicCondition,
  ConfidenceLevel,
  ComicGrade,
  GradeRange,
  ConfidenceScore,
  ParseResult,
  ParseOptions,
  GradeDefinition,
} from './types';
