# comic-grade-parser

Parse and normalize comic book grades from text. Supports CGC numeric grades (9.8, 9.4), letter grades (NM+, VF/NM), and full names (Near Mint, Very Fine).

[![CI](https://github.com/YOUR_USERNAME/comic-grade-parser/actions/workflows/ci.yml/badge.svg)](https://github.com/YOUR_USERNAME/comic-grade-parser/actions/workflows/ci.yml)
[![npm version](https://badge.fury.io/js/comic-grade-parser.svg)](https://www.npmjs.com/package/comic-grade-parser)
[![codecov](https://codecov.io/gh/YOUR_USERNAME/comic-grade-parser/branch/main/graph/badge.svg)](https://codecov.io/gh/YOUR_USERNAME/comic-grade-parser)

## Features

- 🎯 **Parse any grade format** - CGC numeric (9.8), abbreviations (NM+), or full names (Near Mint)
- 📊 **Grade ranges** - Parse "VF-NM" to get 8.0-9.4
- 🏷️ **CGC label detection** - Universal, Signature Series, Restored, Qualified, Conserved
- 📦 **Condition detection** - Raw vs slabbed (CGC/CBCS/PGX)
- 🎲 **Confidence scoring** - Know how reliable the parse is
- 📝 **Full TypeScript support** - Complete type definitions
- ⚡ **Zero dependencies** - Lightweight and fast

## Installation

```bash
npm install comic-grade-parser
```

## Quick Start

```typescript
import { parse, parseGrade, parseGradePoint } from 'comic-grade-parser';

// Full parse with all detection
const result = parse("Amazing Spider-Man #300 CGC 9.8 White Pages");
console.log(result.grade?.gradePoint);  // 9.8
console.log(result.condition);          // 'slabbed'
console.log(result.labelType);          // 'Universal'
console.log(result.confidence.level);   // 'high'

// Quick grade extraction
const grade = parseGrade("NM+ condition");
console.log(grade?.gradeAbbreviation);  // 'NM+'
console.log(grade?.gradePoint);         // 9.6

// Just the number
const point = parseGradePoint("Very Fine copy");
console.log(point);  // 8.0
```

## API Reference

### Main Parser

#### `parse(text: string, options?: ParseOptions): ParseResult`

Full parse with grade, label type, condition, and confidence detection.

```typescript
const result = parse("CGC SS 9.8 signed by Stan Lee");

// ParseResult structure:
{
  grade: {
    gradePoint: 9.8,
    gradeAbbreviation: 'NM/M',
    gradeDescription: 'Near Mint/Mint'
  },
  gradeRange: null,
  labelType: 'Signature Series',
  condition: 'slabbed',
  confidence: {
    level: 'high',
    score: 0.9,
    reasons: ['Numeric grade detected (most reliable)', 'Slabbed/certified grade']
  },
  originalText: 'CGC SS 9.8 signed by Stan Lee',
  success: true
}
```

#### `parseGrade(text: string): ComicGrade | null`

Quick extraction of just the grade.

```typescript
const grade = parseGrade("VF/NM condition");
// { gradePoint: 9.0, gradeAbbreviation: 'VF/NM', gradeDescription: 'Very Fine/Near Mint' }
```

#### `parseGradePoint(text: string): number | null`

Get just the numeric grade.

```typescript
parseGradePoint("Near Mint+");  // 9.6
parseGradePoint("8.5");         // 8.5
parseGradePoint("VG/FN");       // 5.0
```

#### `parseMany(texts: string[], options?: ParseOptions): ParseResult[]`

Batch parse multiple texts.

```typescript
const results = parseMany(["CGC 9.8", "NM+ copy", "Spider-Man #1"]);
// Array of ParseResult objects
```

#### `filterSuccessful(results: ParseResult[]): ParseResult[]`

Filter to only successful parses.

```typescript
const successful = filterSuccessful(parseMany(texts));
```

### Grade Utilities

#### `gradeFromPoint(point: number): ComicGrade | null`

Create a grade from a numeric value.

```typescript
const grade = gradeFromPoint(9.8);
// { gradePoint: 9.8, gradeAbbreviation: 'NM/M', gradeDescription: 'Near Mint/Mint' }
```

#### `formatGrade(grade: ComicGrade): string`

Format a grade for display.

```typescript
formatGrade(grade);  // "9.8 (NM/M) - Near Mint/Mint"
```

#### `compareGrades(a: ComicGrade, b: ComicGrade): number`

Compare two grades (-1, 0, 1).

#### `getAllGradePoints(): number[]`

Get all valid grade points (sorted descending).

### Label Detection

#### `detectLabelType(text: string): CGCLabelType`

Detect CGC label type.

```typescript
detectLabelType("CGC SS 9.8");      // 'Signature Series'
detectLabelType("restored C-2");    // 'Restored'
detectLabelType("CGC 9.8");         // 'Universal'
```

#### `isCGCGraded(text: string): boolean`
#### `isSignatureSeries(text: string): boolean`
#### `isRestored(text: string): boolean`
#### `extractRestorationGrade(text: string): string | null`

```typescript
extractRestorationGrade("CGC 8.0 C-2");  // "C-2"
```

### Condition Detection

#### `detectCondition(text: string): ComicCondition`

Detect raw vs slabbed.

```typescript
detectCondition("CGC 9.8");   // 'slabbed'
detectCondition("raw copy");  // 'raw'
detectCondition("NM");        // 'unknown'
```

#### `detectGradingCompany(text: string): 'CGC' | 'CBCS' | 'PGX' | null`

```typescript
detectGradingCompany("CBCS 9.6");  // 'CBCS'
```

### Range Parsing

#### `parseGradeRange(text: string): GradeRange | null`

Parse grade ranges like "VF-NM".

```typescript
const range = parseGradeRange("VF-NM condition");
// {
//   low: { gradePoint: 8.0, ... },
//   high: { gradePoint: 9.4, ... },
//   originalText: 'VF-NM'
// }
```

#### `getRangeMidpoint(range: GradeRange): number`

```typescript
getRangeMidpoint(range);  // 8.7
```

#### `isGradeInRange(point: number, range: GradeRange): boolean`

```typescript
isGradeInRange(8.5, range);  // true
isGradeInRange(7.0, range);  // false
```

### Confidence Scoring

#### `calculateConfidence(text, grade, range, condition): ConfidenceScore`

Calculate confidence in a parse result.

```typescript
// ConfidenceScore structure:
{
  level: 'high' | 'medium' | 'low',
  score: 0.0-1.0,
  reasons: ['Numeric grade detected', ...]
}
```

## Grade Scale Reference

| Point | Abbreviation | Description |
|-------|-------------|-------------|
| 10.0 | GM | Gem Mint |
| 9.9 | M | Mint |
| 9.8 | NM/M | Near Mint/Mint |
| 9.6 | NM+ | Near Mint+ |
| 9.4 | NM | Near Mint |
| 9.2 | NM- | Near Mint- |
| 9.0 | VF/NM | Very Fine/Near Mint |
| 8.5 | VF+ | Very Fine+ |
| 8.0 | VF | Very Fine |
| 7.5 | VF- | Very Fine- |
| 7.0 | FN/VF | Fine/Very Fine |
| 6.5 | FN+ | Fine+ |
| 6.0 | FN | Fine |
| 5.5 | FN- | Fine- |
| 5.0 | VG/FN | Very Good/Fine |
| 4.5 | VG+ | Very Good+ |
| 4.0 | VG | Very Good |
| 3.5 | VG- | Very Good- |
| 3.0 | GD/VG | Good/Very Good |
| 2.5 | GD+ | Good+ |
| 2.0 | GD | Good |
| 1.8 | GD- | Good- |
| 1.5 | FR/GD | Fair/Good |
| 1.0 | FR | Fair |
| 0.5 | PR | Poor |

## CGC Label Types

- **Universal** (Blue) - Standard grading
- **Signature Series** (Yellow) - Witnessed signature
- **Restored** (Purple) - Restoration detected (C-1 to C-5)
- **Qualified** (Green) - Significant defect noted
- **Conserved** - Minimal conservation work

## TypeScript Types

```typescript
import type {
  ComicGrade,
  GradeRange,
  ParseResult,
  ParseOptions,
  CGCLabelType,
  ComicCondition,
  ConfidenceScore,
  ConfidenceLevel,
} from 'comic-grade-parser';
```

## Parse Options

```typescript
interface ParseOptions {
  detectLabelType?: boolean;   // default: true
  detectCondition?: boolean;   // default: true
  parseRanges?: boolean;       // default: true
  includeConfidence?: boolean; // default: true
}

// Disable features for faster parsing
parse(text, { 
  detectLabelType: false,
  includeConfidence: false 
});
```

## License

MIT
