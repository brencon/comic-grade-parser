/**
 * Confidence scoring for parsed results
 */

import type { ConfidenceLevel, ComicGrade, GradeRange, ConditionState, LabelType, GradingCompany } from './types.js';

/**
 * Factors that affect confidence scoring
 */
export interface ConfidenceFactors {
  /** Grade was found */
  hasGrade: boolean;
  /** Grade is numeric (more precise) */
  isNumericGrade: boolean;
  /** Condition state was determined */
  hasConditionState: boolean;
  /** Label type was identified */
  hasLabelType: boolean;
  /** Grading company was identified */
  hasGradingCompany: boolean;
  /** Grade range was found (less precise than single grade) */
  hasRange: boolean;
  /** Multiple grades found (ambiguous) */
  multipleGradesFound: boolean;
  /** Text length (longer text = more context) */
  textLength: number;
}

/**
 * Weight multipliers for confidence factors
 */
const CONFIDENCE_WEIGHTS = {
  hasGrade: 3,
  isNumericGrade: 2,
  hasConditionState: 1,
  hasLabelType: 1,
  hasGradingCompany: 2,
  hasRange: -1, // Ranges indicate uncertainty
  multipleGradesFound: -2, // Multiple grades = ambiguity
  textLength: 0.01, // Small bonus for longer text
} as const;

/**
 * Thresholds for confidence levels
 */
const CONFIDENCE_THRESHOLDS = {
  high: 6,
  medium: 3,
} as const;

/**
 * Calculate confidence score from factors
 */
export function calculateConfidenceScore(factors: ConfidenceFactors): number {
  let score = 0;

  if (factors.hasGrade) {
    score += CONFIDENCE_WEIGHTS.hasGrade;
  }

  if (factors.isNumericGrade) {
    score += CONFIDENCE_WEIGHTS.isNumericGrade;
  }

  if (factors.hasConditionState) {
    score += CONFIDENCE_WEIGHTS.hasConditionState;
  }

  if (factors.hasLabelType) {
    score += CONFIDENCE_WEIGHTS.hasLabelType;
  }

  if (factors.hasGradingCompany) {
    score += CONFIDENCE_WEIGHTS.hasGradingCompany;
  }

  if (factors.hasRange) {
    score += CONFIDENCE_WEIGHTS.hasRange;
  }

  if (factors.multipleGradesFound) {
    score += CONFIDENCE_WEIGHTS.multipleGradesFound;
  }

  // Text length bonus (capped at 100 chars contribution)
  score += Math.min(factors.textLength, 100) * CONFIDENCE_WEIGHTS.textLength;

  return Math.max(0, score);
}

/**
 * Convert confidence score to level
 */
export function scoreToLevel(score: number): ConfidenceLevel {
  if (score >= CONFIDENCE_THRESHOLDS.high) {
    return 'high';
  }
  if (score >= CONFIDENCE_THRESHOLDS.medium) {
    return 'medium';
  }
  return 'low';
}

/**
 * Calculate confidence level from factors
 */
export function calculateConfidence(factors: ConfidenceFactors): ConfidenceLevel {
  const score = calculateConfidenceScore(factors);
  return scoreToLevel(score);
}

/**
 * Build confidence factors from parse results
 */
export function buildConfidenceFactors(
  grade: ComicGrade | null,
  gradeRange: GradeRange | null,
  conditionState: ConditionState,
  labelType: LabelType,
  gradingCompany: GradingCompany,
  matchedPatterns: string[],
  originalText: string
): ConfidenceFactors {
  // Check if grade is from numeric pattern
  const isNumericGrade = grade !== null && matchedPatterns.some((p) => /\d+\.\d/.test(p));

  // Count unique grades found
  const gradePatterns = matchedPatterns.filter(
    (p) => !p.startsWith('raw:') && !p.startsWith('slabbed:') && !p.startsWith('company:') && !p.includes('label')
  );
  const multipleGradesFound = gradePatterns.length > 1;

  return {
    hasGrade: grade !== null,
    isNumericGrade,
    hasConditionState: conditionState !== 'unknown',
    hasLabelType: labelType !== 'unknown',
    hasGradingCompany: gradingCompany !== 'unknown',
    hasRange: gradeRange !== null,
    multipleGradesFound,
    textLength: originalText.length,
  };
}

/**
 * Get a human-readable confidence explanation
 */
export function explainConfidence(factors: ConfidenceFactors): string[] {
  const explanations: string[] = [];

  if (factors.hasGrade) {
    explanations.push('Grade found');
    if (factors.isNumericGrade) {
      explanations.push('Numeric grade (high precision)');
    }
  } else {
    explanations.push('No grade found');
  }

  if (factors.hasConditionState) {
    explanations.push('Condition state determined');
  }

  if (factors.hasLabelType) {
    explanations.push('Label type identified');
  }

  if (factors.hasGradingCompany) {
    explanations.push('Grading company identified');
  }

  if (factors.hasRange) {
    explanations.push('Grade range (indicates uncertainty)');
  }

  if (factors.multipleGradesFound) {
    explanations.push('Multiple grades found (ambiguous)');
  }

  return explanations;
}

/**
 * Check if confidence is sufficient for automated processing
 */
export function isHighConfidence(level: ConfidenceLevel): boolean {
  return level === 'high';
}

/**
 * Check if confidence is acceptable (medium or high)
 */
export function isAcceptableConfidence(level: ConfidenceLevel): boolean {
  return level === 'high' || level === 'medium';
}
