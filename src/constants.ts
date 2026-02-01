/**
 * Constants and grade mappings for comic grade parsing.
 */

import type { GradeDefinition } from './types';

/**
 * Complete grade scale from 0.5 (Poor) to 10.0 (Gem Mint)
 * Order matters: numeric patterns first, then compound grades,
 * then +/- variants, then base grades.
 */
export const GRADE_DEFINITIONS: GradeDefinition[] = [
  // === NUMERIC GRADES (highest priority) ===
  {
    gradePoint: 10.0,
    abbreviation: 'GM',
    description: 'Gem Mint',
    patterns: [/\b10\.0\b/, /\b10\b(?!\.\d)/],
  },
  {
    gradePoint: 9.9,
    abbreviation: 'M',
    description: 'Mint',
    patterns: [/\b9\.9\b/],
  },
  {
    gradePoint: 9.8,
    abbreviation: 'NM/M',
    description: 'Near Mint/Mint',
    patterns: [/\b9\.8\b/],
  },
  {
    gradePoint: 9.6,
    abbreviation: 'NM+',
    description: 'Near Mint+',
    patterns: [/\b9\.6\b/],
  },
  {
    gradePoint: 9.4,
    abbreviation: 'NM',
    description: 'Near Mint',
    patterns: [/\b9\.4\b/],
  },
  {
    gradePoint: 9.2,
    abbreviation: 'NM-',
    description: 'Near Mint-',
    patterns: [/\b9\.2\b/],
  },
  {
    gradePoint: 9.0,
    abbreviation: 'VF/NM',
    description: 'Very Fine/Near Mint',
    patterns: [/\b9\.0\b/],
  },
  {
    gradePoint: 8.5,
    abbreviation: 'VF+',
    description: 'Very Fine+',
    patterns: [/\b8\.5\b/],
  },
  {
    gradePoint: 8.0,
    abbreviation: 'VF',
    description: 'Very Fine',
    patterns: [/\b8\.0\b/],
  },
  {
    gradePoint: 7.5,
    abbreviation: 'VF-',
    description: 'Very Fine-',
    patterns: [/\b7\.5\b/],
  },
  {
    gradePoint: 7.0,
    abbreviation: 'FN/VF',
    description: 'Fine/Very Fine',
    patterns: [/\b7\.0\b/],
  },
  {
    gradePoint: 6.5,
    abbreviation: 'FN+',
    description: 'Fine+',
    patterns: [/\b6\.5\b/],
  },
  {
    gradePoint: 6.0,
    abbreviation: 'FN',
    description: 'Fine',
    patterns: [/\b6\.0\b/],
  },
  {
    gradePoint: 5.5,
    abbreviation: 'FN-',
    description: 'Fine-',
    patterns: [/\b5\.5\b/],
  },
  {
    gradePoint: 5.0,
    abbreviation: 'VG/FN',
    description: 'Very Good/Fine',
    patterns: [/\b5\.0\b/],
  },
  {
    gradePoint: 4.5,
    abbreviation: 'VG+',
    description: 'Very Good+',
    patterns: [/\b4\.5\b/],
  },
  {
    gradePoint: 4.0,
    abbreviation: 'VG',
    description: 'Very Good',
    patterns: [/\b4\.0\b/],
  },
  {
    gradePoint: 3.5,
    abbreviation: 'VG-',
    description: 'Very Good-',
    patterns: [/\b3\.5\b/],
  },
  {
    gradePoint: 3.0,
    abbreviation: 'GD/VG',
    description: 'Good/Very Good',
    patterns: [/\b3\.0\b/],
  },
  {
    gradePoint: 2.5,
    abbreviation: 'GD+',
    description: 'Good+',
    patterns: [/\b2\.5\b/],
  },
  {
    gradePoint: 2.0,
    abbreviation: 'GD',
    description: 'Good',
    patterns: [/\b2\.0\b/],
  },
  {
    gradePoint: 1.8,
    abbreviation: 'GD-',
    description: 'Good-',
    patterns: [/\b1\.8\b/],
  },
  {
    gradePoint: 1.5,
    abbreviation: 'FR/GD',
    description: 'Fair/Good',
    patterns: [/\b1\.5\b/],
  },
  {
    gradePoint: 1.0,
    abbreviation: 'FR',
    description: 'Fair',
    patterns: [/\b1\.0\b/],
  },
  {
    gradePoint: 0.5,
    abbreviation: 'PR',
    description: 'Poor',
    patterns: [/\b0\.5\b/],
  },

  // === COMPOUND SLASH GRADES (full names) ===
  {
    gradePoint: 9.8,
    abbreviation: 'NM/M',
    description: 'Near Mint/Mint',
    patterns: [/\bNear\s+Mint\s*\/\s*Mint\b/i],
  },
  {
    gradePoint: 9.0,
    abbreviation: 'VF/NM',
    description: 'Very Fine/Near Mint',
    patterns: [/\bVery\s+Fine\s*\/\s*Near\s+Mint\b/i],
  },
  {
    gradePoint: 7.0,
    abbreviation: 'FN/VF',
    description: 'Fine/Very Fine',
    patterns: [/\bFine\s*\/\s*Very\s+Fine\b/i],
  },
  {
    gradePoint: 5.0,
    abbreviation: 'VG/FN',
    description: 'Very Good/Fine',
    patterns: [/\bVery\s+Good\s*\/\s*Fine\b/i],
  },
  {
    gradePoint: 3.0,
    abbreviation: 'GD/VG',
    description: 'Good/Very Good',
    patterns: [/\bGood\s*\/\s*Very\s+Good\b/i],
  },
  {
    gradePoint: 1.5,
    abbreviation: 'FR/GD',
    description: 'Fair/Good',
    patterns: [/\bFair\s*\/\s*Good\b/i],
  },

  // === COMPOUND SLASH GRADES (abbreviations) ===
  {
    gradePoint: 9.8,
    abbreviation: 'NM/M',
    description: 'Near Mint/Mint',
    patterns: [/\bNM\s*\/\s*M\b/i],
  },
  {
    gradePoint: 9.0,
    abbreviation: 'VF/NM',
    description: 'Very Fine/Near Mint',
    patterns: [/\bVF\s*\/\s*NM\b/i],
  },
  {
    gradePoint: 7.0,
    abbreviation: 'FN/VF',
    description: 'Fine/Very Fine',
    patterns: [/\bFN\s*\/\s*VF\b/i],
  },
  {
    gradePoint: 5.0,
    abbreviation: 'VG/FN',
    description: 'Very Good/Fine',
    patterns: [/\bVG\s*\/\s*FN\b/i],
  },
  {
    gradePoint: 3.0,
    abbreviation: 'GD/VG',
    description: 'Good/Very Good',
    patterns: [/\bGD\s*\/\s*VG\b/i, /\bG\s*\/\s*VG\b/i],
  },
  {
    gradePoint: 1.5,
    abbreviation: 'FR/GD',
    description: 'Fair/Good',
    patterns: [/\bFR\s*\/\s*GD\b/i, /\bFR\s*\/\s*G\b/i],
  },

  // === PLUS/MINUS GRADES (full names) ===
  {
    gradePoint: 10.0,
    abbreviation: 'GM',
    description: 'Gem Mint',
    patterns: [/\bGem\s+Mint\b/i],
  },
  {
    gradePoint: 9.9,
    abbreviation: 'M',
    description: 'Mint',
    patterns: [/\bMint\b(?!\s*\/)/i],
  },
  {
    gradePoint: 9.6,
    abbreviation: 'NM+',
    description: 'Near Mint+',
    patterns: [/\bNear\s+Mint\s*\+/i],
  },
  {
    gradePoint: 9.2,
    abbreviation: 'NM-',
    description: 'Near Mint-',
    patterns: [/\bNear\s+Mint\s*-/i],
  },
  {
    gradePoint: 9.4,
    abbreviation: 'NM',
    description: 'Near Mint',
    patterns: [/\bNear\s+Mint\b(?!\s*[+\-/])/i],
  },
  {
    gradePoint: 8.5,
    abbreviation: 'VF+',
    description: 'Very Fine+',
    patterns: [/\bVery\s+Fine\s*\+/i],
  },
  {
    gradePoint: 7.5,
    abbreviation: 'VF-',
    description: 'Very Fine-',
    patterns: [/\bVery\s+Fine\s*-/i],
  },
  {
    gradePoint: 8.0,
    abbreviation: 'VF',
    description: 'Very Fine',
    patterns: [/\bVery\s+Fine\b(?!\s*[+\-/])/i],
  },
  {
    gradePoint: 6.5,
    abbreviation: 'FN+',
    description: 'Fine+',
    patterns: [/\bFine\s*\+/i],
  },
  {
    gradePoint: 5.5,
    abbreviation: 'FN-',
    description: 'Fine-',
    patterns: [/\bFine\s*-(?!\s*\w)/i],
  },
  {
    gradePoint: 6.0,
    abbreviation: 'FN',
    description: 'Fine',
    patterns: [/\bFine\b(?!\s*[+\-/])/i],
  },
  {
    gradePoint: 4.5,
    abbreviation: 'VG+',
    description: 'Very Good+',
    patterns: [/\bVery\s+Good\s*\+/i],
  },
  {
    gradePoint: 3.5,
    abbreviation: 'VG-',
    description: 'Very Good-',
    patterns: [/\bVery\s+Good\s*-/i],
  },
  {
    gradePoint: 4.0,
    abbreviation: 'VG',
    description: 'Very Good',
    patterns: [/\bVery\s+Good\b(?!\s*[+\-/])/i],
  },
  {
    gradePoint: 2.5,
    abbreviation: 'GD+',
    description: 'Good+',
    patterns: [/\bGood\s*\+/i],
  },
  {
    gradePoint: 1.8,
    abbreviation: 'GD-',
    description: 'Good-',
    patterns: [/\bGood\s*-/i],
  },
  {
    gradePoint: 2.0,
    abbreviation: 'GD',
    description: 'Good',
    patterns: [/\bGood\b(?!\s*[+\-/])/i],
  },
  {
    gradePoint: 1.0,
    abbreviation: 'FR',
    description: 'Fair',
    patterns: [/\bFair\b(?!\s*[/])/i],
  },
  {
    gradePoint: 0.5,
    abbreviation: 'PR',
    description: 'Poor',
    patterns: [/\bPoor\b/i],
  },

  // === ABBREVIATION GRADES (lowest priority) ===
  {
    gradePoint: 10.0,
    abbreviation: 'GM',
    description: 'Gem Mint',
    patterns: [/\bGM\b/i],
  },
  {
    gradePoint: 9.6,
    abbreviation: 'NM+',
    description: 'Near Mint+',
    patterns: [/\bNM\s*\+/i],
  },
  {
    gradePoint: 9.2,
    abbreviation: 'NM-',
    description: 'Near Mint-',
    patterns: [/\bNM\s*-(?!\s*\w)/i],
  },
  {
    gradePoint: 9.4,
    abbreviation: 'NM',
    description: 'Near Mint',
    patterns: [/\bNM\b(?!\s*[+\-/M])/i],
  },
  {
    gradePoint: 8.5,
    abbreviation: 'VF+',
    description: 'Very Fine+',
    patterns: [/\bVF\s*\+/i],
  },
  {
    gradePoint: 7.5,
    abbreviation: 'VF-',
    description: 'Very Fine-',
    patterns: [/\bVF\s*-(?!\s*\w)/i],
  },
  {
    gradePoint: 8.0,
    abbreviation: 'VF',
    description: 'Very Fine',
    patterns: [/\bVF\b(?!\s*[+\-/])/i],
  },
  {
    gradePoint: 6.5,
    abbreviation: 'FN+',
    description: 'Fine+',
    patterns: [/\bFN\s*\+/i, /\bF\s*\+/i],
  },
  {
    gradePoint: 5.5,
    abbreviation: 'FN-',
    description: 'Fine-',
    patterns: [/\bFN\s*-(?!\s*\w)/i, /\bF\s*-(?!\s*\w)/i],
  },
  {
    gradePoint: 6.0,
    abbreviation: 'FN',
    description: 'Fine',
    patterns: [/\bFN\b(?!\s*[+\-/])/i],
  },
  {
    gradePoint: 4.5,
    abbreviation: 'VG+',
    description: 'Very Good+',
    patterns: [/\bVG\s*\+/i],
  },
  {
    gradePoint: 3.5,
    abbreviation: 'VG-',
    description: 'Very Good-',
    patterns: [/\bVG\s*-(?!\s*\w)/i],
  },
  {
    gradePoint: 4.0,
    abbreviation: 'VG',
    description: 'Very Good',
    patterns: [/\bVG\b(?!\s*[+\-/])/i],
  },
  {
    gradePoint: 2.5,
    abbreviation: 'GD+',
    description: 'Good+',
    patterns: [/\bGD\s*\+/i, /\bG\s*\+/i],
  },
  {
    gradePoint: 1.8,
    abbreviation: 'GD-',
    description: 'Good-',
    patterns: [/\bGD\s*-/i, /\bG\s*-(?!\s*\w)/i],
  },
  {
    gradePoint: 2.0,
    abbreviation: 'GD',
    description: 'Good',
    patterns: [/\bGD\b(?!\s*[+\-/])/i],
  },
  {
    gradePoint: 1.0,
    abbreviation: 'FR',
    description: 'Fair',
    patterns: [/\bFR\b(?!\s*[/])/i],
  },
  {
    gradePoint: 0.5,
    abbreviation: 'PR',
    description: 'Poor',
    patterns: [/\bPR\b/i],
  },
  {
    gradePoint: 9.9,
    abbreviation: 'M',
    description: 'Mint',
    patterns: [/\bM\b(?!\w)/i],
  },
];

/**
 * Patterns for detecting CGC label types
 */
export const LABEL_PATTERNS: Record<string, RegExp[]> = {
  Universal: [
    /\buniversal\b/i,
    /\bblue\s+label\b/i,
    /\bCGC\s+(?:graded\s+)?(?:\d+\.?\d*)\b/i,
  ],
  'Signature Series': [
    /\bsignature\s+series\b/i,
    /\bSS\b(?:\s+label)?/i,
    /\byellow\s+label\b/i,
    /\bsigned\b.*\bCGC\b/i,
    /\bCGC\b.*\bsigned\b/i,
    /\bwitnessed\s+signature\b/i,
  ],
  Restored: [
    /\brestored\b/i,
    /\bpurple\s+label\b/i,
    /\brestoration\b/i,
    /\bC-\d\b/i,
  ],
  Qualified: [/\bqualified\b/i, /\bgreen\s+label\b/i, /\bQualified\s+grade\b/i],
  Conserved: [/\bconserved\b/i, /\bconservation\b/i],
};

/**
 * Patterns for detecting raw vs slabbed condition
 */
export const CONDITION_PATTERNS: { slabbed: RegExp[]; raw: RegExp[] } = {
  slabbed: [
    /\bCGC\b/i,
    /\bCBCS\b/i,
    /\bPGX\b/i,
    /\bslabbed?\b/i,
    /\bencapsulated\b/i,
    /\bgraded\s+(?:comic|book)\b/i,
    /\bprofessionally\s+graded\b/i,
    /\bthird[\s-]?party\s+graded\b/i,
  ],
  raw: [
    /\braw\b/i,
    /\bungraded\b/i,
    /\bnot\s+graded\b/i,
    /\bun-graded\b/i,
    /\bnon[\s-]?graded\b/i,
    /\bno\s+slab\b/i,
  ],
};

/**
 * Map from grade abbreviation to grade point for quick lookups
 */
export const ABBREVIATION_TO_GRADE: Record<string, number> = {
  GM: 10.0,
  M: 9.9,
  'NM/M': 9.8,
  'NM+': 9.6,
  NM: 9.4,
  'NM-': 9.2,
  'VF/NM': 9.0,
  'VF+': 8.5,
  VF: 8.0,
  'VF-': 7.5,
  'FN/VF': 7.0,
  'FN+': 6.5,
  FN: 6.0,
  'FN-': 5.5,
  'VG/FN': 5.0,
  'VG+': 4.5,
  VG: 4.0,
  'VG-': 3.5,
  'GD/VG': 3.0,
  'GD+': 2.5,
  GD: 2.0,
  'GD-': 1.8,
  'FR/GD': 1.5,
  FR: 1.0,
  PR: 0.5,
};

/**
 * Map from grade point to full grade info
 */
export const GRADE_POINT_MAP: Record<
  number,
  { abbreviation: string; description: string }
> = {
  10.0: { abbreviation: 'GM', description: 'Gem Mint' },
  9.9: { abbreviation: 'M', description: 'Mint' },
  9.8: { abbreviation: 'NM/M', description: 'Near Mint/Mint' },
  9.6: { abbreviation: 'NM+', description: 'Near Mint+' },
  9.4: { abbreviation: 'NM', description: 'Near Mint' },
  9.2: { abbreviation: 'NM-', description: 'Near Mint-' },
  9.0: { abbreviation: 'VF/NM', description: 'Very Fine/Near Mint' },
  8.5: { abbreviation: 'VF+', description: 'Very Fine+' },
  8.0: { abbreviation: 'VF', description: 'Very Fine' },
  7.5: { abbreviation: 'VF-', description: 'Very Fine-' },
  7.0: { abbreviation: 'FN/VF', description: 'Fine/Very Fine' },
  6.5: { abbreviation: 'FN+', description: 'Fine+' },
  6.0: { abbreviation: 'FN', description: 'Fine' },
  5.5: { abbreviation: 'FN-', description: 'Fine-' },
  5.0: { abbreviation: 'VG/FN', description: 'Very Good/Fine' },
  4.5: { abbreviation: 'VG+', description: 'Very Good+' },
  4.0: { abbreviation: 'VG', description: 'Very Good' },
  3.5: { abbreviation: 'VG-', description: 'Very Good-' },
  3.0: { abbreviation: 'GD/VG', description: 'Good/Very Good' },
  2.5: { abbreviation: 'GD+', description: 'Good+' },
  2.0: { abbreviation: 'GD', description: 'Good' },
  1.8: { abbreviation: 'GD-', description: 'Good-' },
  1.5: { abbreviation: 'FR/GD', description: 'Fair/Good' },
  1.0: { abbreviation: 'FR', description: 'Fair' },
  0.5: { abbreviation: 'PR', description: 'Poor' },
};
