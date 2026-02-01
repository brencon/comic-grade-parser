/**
 * comic-grade-parser
 * Parser for extracting comic book grades from listing titles
 */

// Main parser exports
export {
  ComicGradeParser,
  parse,
  quickParse,
  hasGrade,
  createParser,
} from './parser.js';

// Type exports
export type {
  ComicGrade,
  GradeRange,
  LabelType,
  ConditionState,
  GradingCompany,
  ConfidenceLevel,
  ParseResult,
  GradeDefinition,
  ParserOptions,
} from './types.js';

export { DEFAULT_PARSER_OPTIONS } from './types.js';

// Grade parsing exports
export {
  parseGrade,
  parseNumericGrade,
  parseTextGrade,
  findAllGrades,
  gradeFromPoint,
  gradeFromAbbreviation,
  isValidGradePoint,
  isValidAbbreviation,
  compareGrades,
  gradesEqual,
} from './grade.js';

// Label detection exports
export {
  detectLabelType,
  detectGradingCompany,
  detectLabel,
  isSignatureSeries,
  isRestored,
  isQualified,
  getMatchedLabelPatterns,
} from './label-detector.js';

export type { LabelDetectionResult } from './label-detector.js';

// Condition detection exports
export {
  detectConditionState,
  detectCondition,
  isRaw,
  isSlabbed,
  countRawIndicators,
  countSlabbedIndicators,
  getMatchedRawPatterns,
  getMatchedSlabbedPatterns,
} from './condition-detector.js';

export type { ConditionDetectionResult } from './condition-detector.js';

// Range parsing exports
export {
  parseRange,
  parseRangeWithDetails,
  hasRange,
  getRangeMidpoint,
  getRangeSpread,
  isGradeInRange,
  createRange,
  createRangeFromAbbreviations,
} from './range-parser.js';

export type { RangeParseResult } from './range-parser.js';

// Confidence exports
export {
  calculateConfidence,
  calculateConfidenceScore,
  scoreToLevel,
  buildConfidenceFactors,
  explainConfidence,
  isHighConfidence,
  isAcceptableConfidence,
} from './confidence.js';

export type { ConfidenceFactors } from './confidence.js';

// Constants exports
export {
  GRADE_SCALE,
  TEXT_GRADE_PATTERNS,
  ALL_GRADES,
  LABEL_PATTERNS,
  GRADING_COMPANY_PATTERNS,
  RAW_PATTERNS,
  SLABBED_PATTERNS,
  RANGE_PATTERNS,
  GRADE_BOUNDS,
  ABBREVIATION_TO_GRADE,
  GRADE_TO_ABBREVIATION,
} from './constants.js';
