/**
 * Constants for comic grade parsing
 */

import type { GradeDefinition } from './types.js';

/**
 * Complete grade scale from 0.5 (Poor) to 10.0 (Gem Mint)
 * Ordered from highest to lowest for pattern matching priority
 */
export const GRADE_SCALE: readonly GradeDefinition[] = [
  // Numeric patterns first (most specific)
  { gradePoint: 10.0, abbreviation: 'GM', description: 'Gem Mint', patterns: [/\b10\.0\b/] },
  { gradePoint: 9.9, abbreviation: 'M', description: 'Mint', patterns: [/\b9\.9\b/] },
  { gradePoint: 9.8, abbreviation: 'NM/M', description: 'Near Mint/Mint', patterns: [/\b9\.8\b/] },
  { gradePoint: 9.6, abbreviation: 'NM+', description: 'Near Mint+', patterns: [/\b9\.6\b/] },
  { gradePoint: 9.4, abbreviation: 'NM', description: 'Near Mint', patterns: [/\b9\.4\b/] },
  { gradePoint: 9.2, abbreviation: 'NM-', description: 'Near Mint-', patterns: [/\b9\.2\b/] },
  { gradePoint: 9.0, abbreviation: 'VF/NM', description: 'Very Fine/Near Mint', patterns: [/\b9\.0\b/] },
  { gradePoint: 8.5, abbreviation: 'VF+', description: 'Very Fine+', patterns: [/\b8\.5\b/] },
  { gradePoint: 8.0, abbreviation: 'VF', description: 'Very Fine', patterns: [/\b8\.0\b/] },
  { gradePoint: 7.5, abbreviation: 'VF-', description: 'Very Fine-', patterns: [/\b7\.5\b/] },
  { gradePoint: 7.0, abbreviation: 'FN/VF', description: 'Fine/Very Fine', patterns: [/\b7\.0\b/] },
  { gradePoint: 6.5, abbreviation: 'FN+', description: 'Fine+', patterns: [/\b6\.5\b/] },
  { gradePoint: 6.0, abbreviation: 'FN', description: 'Fine', patterns: [/\b6\.0\b/] },
  { gradePoint: 5.5, abbreviation: 'FN-', description: 'Fine-', patterns: [/\b5\.5\b/] },
  { gradePoint: 5.0, abbreviation: 'VG/FN', description: 'Very Good/Fine', patterns: [/\b5\.0\b/] },
  { gradePoint: 4.5, abbreviation: 'VG+', description: 'Very Good+', patterns: [/\b4\.5\b/] },
  { gradePoint: 4.0, abbreviation: 'VG', description: 'Very Good', patterns: [/\b4\.0\b/] },
  { gradePoint: 3.5, abbreviation: 'VG-', description: 'Very Good-', patterns: [/\b3\.5\b/] },
  { gradePoint: 3.0, abbreviation: 'GD/VG', description: 'Good/Very Good', patterns: [/\b3\.0\b/] },
  { gradePoint: 2.5, abbreviation: 'GD+', description: 'Good+', patterns: [/\b2\.5\b/] },
  { gradePoint: 2.0, abbreviation: 'GD', description: 'Good', patterns: [/\b2\.0\b/] },
  { gradePoint: 1.8, abbreviation: 'GD-', description: 'Good-', patterns: [/\b1\.8\b/] },
  { gradePoint: 1.5, abbreviation: 'FR/GD', description: 'Fair/Good', patterns: [/\b1\.5\b/] },
  { gradePoint: 1.0, abbreviation: 'FR', description: 'Fair', patterns: [/\b1\.0\b/] },
  { gradePoint: 0.5, abbreviation: 'PR', description: 'Poor', patterns: [/\b0\.5\b/] },
] as const;

/**
 * Text-based grade patterns (compound grades first, then +/-, then base)
 * These are checked after numeric patterns
 */
export const TEXT_GRADE_PATTERNS: readonly GradeDefinition[] = [
  // Compound "/" grades first (most specific text patterns)
  { gradePoint: 10.0, abbreviation: 'GM', description: 'Gem Mint', patterns: [/\bGem\s+Mint\b/i, /\bGM\b/] },
  { gradePoint: 9.8, abbreviation: 'NM/M', description: 'Near Mint/Mint', patterns: [/\bNear\s+Mint\s*\/\s*Mint\b/i, /\bNM\s*\/\s*M\b/i] },
  { gradePoint: 9.0, abbreviation: 'VF/NM', description: 'Very Fine/Near Mint', patterns: [/\bVery\s+Fine\s*\/\s*Near\s+Mint\b/i, /\bVF\s*\/\s*NM\b/i] },
  { gradePoint: 7.0, abbreviation: 'FN/VF', description: 'Fine/Very Fine', patterns: [/\bFine\s*\/\s*Very\s+Fine\b/i, /\bFN\s*\/\s*VF\b/i] },
  { gradePoint: 5.0, abbreviation: 'VG/FN', description: 'Very Good/Fine', patterns: [/\bVery\s+Good\s*\/\s*Fine\b/i, /\bVG\s*\/\s*FN\b/i] },
  { gradePoint: 3.0, abbreviation: 'GD/VG', description: 'Good/Very Good', patterns: [/\bGood\s*\/\s*Very\s+Good\b/i, /\bGD\s*\/\s*VG\b/i] },
  { gradePoint: 1.5, abbreviation: 'FR/GD', description: 'Fair/Good', patterns: [/\bFair\s*\/\s*Good\b/i, /\bFR\s*\/\s*GD\b/i] },
  
  // +/- variants (before base grades)
  { gradePoint: 9.6, abbreviation: 'NM+', description: 'Near Mint+', patterns: [/\bNear\s+Mint\+/i, /\bNM\+/i] },
  { gradePoint: 9.2, abbreviation: 'NM-', description: 'Near Mint-', patterns: [/\bNear\s+Mint-/i, /\bNM-/i] },
  { gradePoint: 8.5, abbreviation: 'VF+', description: 'Very Fine+', patterns: [/\bVery\s+Fine\+/i, /\bVF\+/i] },
  { gradePoint: 7.5, abbreviation: 'VF-', description: 'Very Fine-', patterns: [/\bVery\s+Fine-/i, /\bVF-/i] },
  { gradePoint: 6.5, abbreviation: 'FN+', description: 'Fine+', patterns: [/\bFine\+/i, /\bFN\+/i] },
  { gradePoint: 5.5, abbreviation: 'FN-', description: 'Fine-', patterns: [/\bFine-/i, /\bFN-/i] },
  { gradePoint: 4.5, abbreviation: 'VG+', description: 'Very Good+', patterns: [/\bVery\s+Good\+/i, /\bVG\+/i] },
  { gradePoint: 3.5, abbreviation: 'VG-', description: 'Very Good-', patterns: [/\bVery\s+Good-/i, /\bVG-/i] },
  { gradePoint: 2.5, abbreviation: 'GD+', description: 'Good+', patterns: [/\bGood\+/i, /\bGD\+/i] },
  { gradePoint: 1.8, abbreviation: 'GD-', description: 'Good-', patterns: [/\bGood-/i, /\bGD-/i] },
  
  // Base grades (least specific)
  { gradePoint: 9.4, abbreviation: 'NM', description: 'Near Mint', patterns: [/\bNear\s+Mint\b/i, /\bNM\b/] },
  { gradePoint: 8.0, abbreviation: 'VF', description: 'Very Fine', patterns: [/\bVery\s+Fine\b/i, /\bVF\b/] },
  { gradePoint: 6.0, abbreviation: 'FN', description: 'Fine', patterns: [/\bFine\b/i, /\bFN\b/] },
  { gradePoint: 4.0, abbreviation: 'VG', description: 'Very Good', patterns: [/\bVery\s+Good\b/i, /\bVG\b/] },
  { gradePoint: 2.0, abbreviation: 'GD', description: 'Good', patterns: [/\bGood\b/i, /\bGD\b/] },
  { gradePoint: 1.0, abbreviation: 'FR', description: 'Fair', patterns: [/\bFair\b/i, /\bFR\b/] },
  { gradePoint: 0.5, abbreviation: 'PR', description: 'Poor', patterns: [/\bPoor\b/i, /\bPR\b/] },
  { gradePoint: 9.9, abbreviation: 'M', description: 'Mint', patterns: [/\bMint\b/i] },
] as const;

/**
 * All grades combined (numeric first, then text)
 */
export const ALL_GRADES: readonly GradeDefinition[] = [
  ...GRADE_SCALE,
  ...TEXT_GRADE_PATTERNS,
] as const;

/**
 * Patterns for detecting CGC label types
 */
export const LABEL_PATTERNS = {
  universal: [/\buniversal\b/i, /\bblue\s*label\b/i],
  signature: [/\bsignature\s*series\b/i, /\bss\b/i, /\byellow\s*label\b/i, /\bsigned\b/i],
  qualified: [/\bqualified\b/i, /\bgreen\s*label\b/i],
  restored: [/\brestored\b/i, /\bpurple\s*label\b/i, /\brestoration\b/i],
  conserved: [/\bconserved\b/i, /\bconservation\b/i],
} as const;

/**
 * Patterns for detecting grading companies
 */
export const GRADING_COMPANY_PATTERNS = {
  CGC: [/\bCGC\b/i, /\bCertified\s+Guaranty\b/i],
  CBCS: [/\bCBCS\b/i, /\bComic\s+Book\s+Certification\b/i],
  PGX: [/\bPGX\b/i, /\bProfessional\s+Grading\b/i],
} as const;

/**
 * Patterns for detecting raw (ungraded) comics
 */
export const RAW_PATTERNS: readonly RegExp[] = [
  /\braw\b/i,
  /\bungraded\b/i,
  /\bnot\s+graded\b/i,
  /\bnon[-\s]?graded\b/i,
] as const;

/**
 * Patterns for detecting slabbed (graded) comics
 */
export const SLABBED_PATTERNS: readonly RegExp[] = [
  /\bslabbed\b/i,
  /\bgraded\b/i,
  /\bencapsulated\b/i,
  /\bCGC\b/i,
  /\bCBCS\b/i,
  /\bPGX\b/i,
] as const;

/**
 * Patterns for detecting grade ranges
 */
export const RANGE_PATTERNS: readonly RegExp[] = [
  // "VG to FN", "VG-to-FN"
  /\b([A-Z]{1,2}(?:[+-])?)\s*(?:to|-)\s*([A-Z]{1,2}(?:[+-])?)\b/i,
  // "VG/FN range", "VG-FN range"
  /\b([A-Z]{1,2}(?:[+-])?)\s*[-\/]\s*([A-Z]{1,2}(?:[+-])?)\s*range\b/i,
  // "4.0-6.0", "4.0 to 6.0"
  /\b(\d+\.\d)\s*(?:to|-)\s*(\d+\.\d)\b/,
] as const;

/**
 * Minimum and maximum grade values
 */
export const GRADE_BOUNDS = {
  MIN: 0.5,
  MAX: 10.0,
} as const;

/**
 * Map of abbreviations to grade points for quick lookup
 */
export const ABBREVIATION_TO_GRADE: ReadonlyMap<string, number> = new Map([
  ['GM', 10.0],
  ['M', 9.9],
  ['NM/M', 9.8],
  ['NM+', 9.6],
  ['NM', 9.4],
  ['NM-', 9.2],
  ['VF/NM', 9.0],
  ['VF+', 8.5],
  ['VF', 8.0],
  ['VF-', 7.5],
  ['FN/VF', 7.0],
  ['FN+', 6.5],
  ['FN', 6.0],
  ['FN-', 5.5],
  ['VG/FN', 5.0],
  ['VG+', 4.5],
  ['VG', 4.0],
  ['VG-', 3.5],
  ['GD/VG', 3.0],
  ['GD+', 2.5],
  ['GD', 2.0],
  ['GD-', 1.8],
  ['FR/GD', 1.5],
  ['FR', 1.0],
  ['PR', 0.5],
]);

/**
 * Map of grade points to abbreviations for reverse lookup
 */
export const GRADE_TO_ABBREVIATION: ReadonlyMap<number, string> = new Map(
  Array.from(ABBREVIATION_TO_GRADE.entries()).map(([abbr, grade]) => [grade, abbr])
);
