/**
 * Confidence scoring for parse results.
 */

import type { ComicGrade, GradeRange, ComicCondition, ConfidenceScore } from './types';

/**
 * Factors that affect confidence scoring
 */
interface ConfidenceFactors {
  /** Grade was detected */
  hasGrade: boolean;
  /** Grade was from numeric value (most reliable) */
  isNumericGrade: boolean;
  /** Grade was from full name (reliable) */
  isFullNameGrade: boolean;
  /** Grade range was detected instead of single grade */
  isRange: boolean;
  /** Condition (raw/slabbed) was detected */
  hasCondition: boolean;
  /** Condition is slabbed (more reliable grading) */
  isSlabbed: boolean;
  /** Multiple conflicting grades detected */
  hasConflictingGrades: boolean;
  /** Text is very short (less context) */
  isShortText: boolean;
  /** Text contains ambiguous terms */
  hasAmbiguousTerms: boolean;
}

/**
 * Analyze text for confidence factors
 */
export function analyzeConfidenceFactors(
  text: string,
  grade: ComicGrade | null,
  gradeRange: GradeRange | null,
  condition: ComicCondition
): ConfidenceFactors {
  const trimmed = text.trim();

  // Check if grade came from numeric pattern
  const isNumericGrade = grade !== null && /\b\d+\.?\d*\b/.test(trimmed);

  // Check for full name patterns
  const fullNamePatterns = [
    /\bNear\s+Mint\b/i,
    /\bVery\s+Fine\b/i,
    /\bVery\s+Good\b/i,
    /\bGem\s+Mint\b/i,
  ];
  const isFullNameGrade =
    grade !== null && fullNamePatterns.some((p) => p.test(trimmed));

  // Check for multiple grade mentions (potential conflicts)
  const gradeMatches = trimmed.match(
    /\b(NM|VF|FN|VG|GD|FR|PR|GM|\d+\.\d)\b/gi
  );
  const hasConflictingGrades = gradeMatches !== null && gradeMatches.length > 2;

  // Check for ambiguous terms
  const ambiguousPatterns = [
    /\babout\b/i,
    /\bapprox(?:imately)?\b/i,
    /\bestimated?\b/i,
    /\bmaybe\b/i,
    /\bpossibly\b/i,
    /\bi\s+think\b/i,
    /\blooks\s+like\b/i,
    /\bprobably\b/i,
  ];
  const hasAmbiguousTerms = ambiguousPatterns.some((p) => p.test(trimmed));

  return {
    hasGrade: grade !== null,
    isNumericGrade,
    isFullNameGrade,
    isRange: gradeRange !== null,
    hasCondition: condition !== 'unknown',
    isSlabbed: condition === 'slabbed',
    hasConflictingGrades,
    isShortText: trimmed.length < 20,
    hasAmbiguousTerms,
  };
}

/**
 * Calculate confidence score based on factors
 */
export function calculateConfidence(
  text: string,
  grade: ComicGrade | null,
  gradeRange: GradeRange | null,
  condition: ComicCondition
): ConfidenceScore {
  const factors = analyzeConfidenceFactors(text, grade, gradeRange, condition);
  const reasons: string[] = [];
  let score = 0.5; // Base score

  // No grade found - low confidence
  if (!factors.hasGrade && !factors.isRange) {
    return {
      level: 'low',
      score: 0.1,
      reasons: ['No grade detected in text'],
    };
  }

  // Positive factors
  if (factors.isNumericGrade) {
    score += 0.25;
    reasons.push('Numeric grade detected (most reliable)');
  } else if (factors.isFullNameGrade) {
    score += 0.15;
    reasons.push('Full grade name detected');
  }

  if (factors.isSlabbed) {
    score += 0.15;
    reasons.push('Slabbed/certified grade (professionally graded)');
  } else if (factors.hasCondition) {
    score += 0.05;
    reasons.push('Condition detected');
  }

  // Negative factors
  if (factors.isRange) {
    score -= 0.1;
    reasons.push('Grade range instead of specific grade');
  }

  if (factors.hasConflictingGrades) {
    score -= 0.2;
    reasons.push('Multiple grade indicators (potential conflict)');
  }

  if (factors.hasAmbiguousTerms) {
    score -= 0.15;
    reasons.push('Ambiguous language in text');
  }

  if (factors.isShortText) {
    score -= 0.1;
    reasons.push('Limited context (short text)');
  }

  // Clamp score between 0 and 1
  score = Math.max(0, Math.min(1, score));

  // Determine level based on score
  let level: 'high' | 'medium' | 'low';
  if (score >= 0.7) {
    level = 'high';
  } else if (score >= 0.4) {
    level = 'medium';
  } else {
    level = 'low';
  }

  return {
    level,
    score: Math.round(score * 100) / 100, // Round to 2 decimal places
    reasons,
  };
}

/**
 * Create a high confidence score (for programmatic grade creation)
 */
export function createHighConfidence(reason = 'Programmatically created'): ConfidenceScore {
  return {
    level: 'high',
    score: 1.0,
    reasons: [reason],
  };
}

/**
 * Create a low confidence score
 */
export function createLowConfidence(reason: string): ConfidenceScore {
  return {
    level: 'low',
    score: 0.1,
    reasons: [reason],
  };
}
