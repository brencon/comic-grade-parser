/**
 * Core types for comic grade parsing.
 */

/**
 * Numeric grade value (0.5-10.0 on CGC scale)
 */
export type GradePoint = number;

/**
 * Grade abbreviation (e.g., "NM+", "VF/NM", "GD")
 */
export type GradeAbbreviation = string;

/**
 * Full grade description (e.g., "Near Mint+", "Very Fine/Near Mint")
 */
export type GradeDescription = string;

/**
 * CGC label types indicating certification status
 */
export type CGCLabelType =
  | 'Universal'
  | 'Signature Series'
  | 'Restored'
  | 'Qualified'
  | 'Conserved'
  | 'Unknown';

/**
 * Comic condition indicating packaging state
 */
export type ComicCondition = 'slabbed' | 'raw' | 'unknown';

/**
 * Confidence level for parse results
 */
export type ConfidenceLevel = 'high' | 'medium' | 'low';

/**
 * Represents a single comic book grade
 */
export interface ComicGrade {
  gradePoint: GradePoint;
  gradeAbbreviation: GradeAbbreviation;
  gradeDescription: GradeDescription;
}

/**
 * Represents a grade range (e.g., VF-NM = 8.0-9.4)
 */
export interface GradeRange {
  low: ComicGrade;
  high: ComicGrade;
  originalText: string;
}

/**
 * Confidence scoring for parse results
 */
export interface ConfidenceScore {
  level: ConfidenceLevel;
  score: number;
  reasons: string[];
}

/**
 * Complete parse result with all detected information
 */
export interface ParseResult {
  grade: ComicGrade | null;
  gradeRange: GradeRange | null;
  labelType: CGCLabelType;
  condition: ComicCondition;
  confidence: ConfidenceScore;
  originalText: string;
  success: boolean;
}

/**
 * Options for the parser
 */
export interface ParseOptions {
  detectLabelType?: boolean;
  detectCondition?: boolean;
  parseRanges?: boolean;
  includeConfidence?: boolean;
}

/**
 * Internal grade definition for mapping
 */
export interface GradeDefinition {
  gradePoint: GradePoint;
  abbreviation: GradeAbbreviation;
  description: GradeDescription;
  patterns: RegExp[];
}
