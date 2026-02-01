/**
 * Types for comic grade parsing
 */

/**
 * Represents a comic book grade
 */
export interface ComicGrade {
  /** Numeric grade (0.5-10.0) */
  gradePoint: number;
  /** Abbreviated grade (e.g., "VF+") */
  gradeLetters: string;
  /** Full grade description (e.g., "Very Fine+") */
  gradeDescription: string;
}

/**
 * Grade range for comics listed with a range (e.g., "VG to FN")
 */
export interface GradeRange {
  /** Lower bound of grade range */
  low: ComicGrade;
  /** Upper bound of grade range */
  high: ComicGrade;
}

/**
 * Types of CGC/grading company labels
 */
export type LabelType =
  | 'universal'    // Standard blue label
  | 'signature'    // Yellow label - verified signature
  | 'qualified'    // Green label - notable defect
  | 'restored'     // Purple label - restoration detected
  | 'conserved'    // Purple (lighter) - conservation work
  | 'unknown';     // Could not determine label type

/**
 * Comic condition state
 */
export type ConditionState =
  | 'raw'          // Ungraded comic
  | 'slabbed'      // Professionally graded and encapsulated
  | 'unknown';     // Could not determine condition state

/**
 * Grading company
 */
export type GradingCompany =
  | 'CGC'          // Certified Guaranty Company
  | 'CBCS'         // Comic Book Certification Service
  | 'PGX'          // Professional Grading Experts
  | 'unknown';     // Could not determine grading company

/**
 * Confidence level for parsed results
 */
export type ConfidenceLevel = 'high' | 'medium' | 'low';

/**
 * Full parsing result
 */
export interface ParseResult {
  /** Parsed grade (if found) */
  grade: ComicGrade | null;
  /** Grade range (if found, e.g., "VG-FN") */
  gradeRange: GradeRange | null;
  /** Condition state (raw vs slabbed) */
  conditionState: ConditionState;
  /** Type of label (for slabbed comics) */
  labelType: LabelType;
  /** Grading company (for slabbed comics) */
  gradingCompany: GradingCompany;
  /** Confidence in the parsed result */
  confidence: ConfidenceLevel;
  /** Original text that was parsed */
  originalText: string;
  /** Matched patterns (for debugging) */
  matchedPatterns: string[];
}

/**
 * Grade definition for the grade map
 */
export interface GradeDefinition {
  /** Numeric grade (0.5-10.0) */
  gradePoint: number;
  /** Abbreviated grade (e.g., "VF+") */
  abbreviation: string;
  /** Full description (e.g., "Very Fine+") */
  description: string;
  /** Regex patterns to match this grade */
  patterns: RegExp[];
}

/**
 * Options for the parser
 */
export interface ParserOptions {
  /** Whether to detect grade ranges */
  detectRanges?: boolean;
  /** Whether to detect label types */
  detectLabels?: boolean;
  /** Whether to detect condition state */
  detectCondition?: boolean;
  /** Case sensitivity for matching */
  caseSensitive?: boolean;
}

/**
 * Default parser options
 */
export const DEFAULT_PARSER_OPTIONS: Required<ParserOptions> = {
  detectRanges: true,
  detectLabels: true,
  detectCondition: true,
  caseSensitive: false,
};
