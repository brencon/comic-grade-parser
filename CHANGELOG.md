# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2026-02-01

### Added

- Initial release
- Parse comic grades from text (CGC 9.8, NM+, VF/NM, etc.)
- Convert text grades to numeric scores (0.5-10.0 scale)
- Support for abbreviations (NM, VF, FN, VG, GD, FR, PR)
- Support for full grade names (Near Mint, Very Fine, etc.)
- Support for compound grades (NM/M, VF/NM, FN/VF, etc.)
- Support for +/- grade modifiers
- CGC label type detection (Universal, Signature Series, Restored, Qualified, Conserved)
- Raw vs slabbed condition detection
- Grading company detection (CGC, CBCS, PGX)
- Grade range parsing ("VF-NM" → 8.0-9.4)
- Confidence scoring for parse results
- Batch parsing with `parseMany()`
- Full TypeScript types and exports
- 100% test coverage
- ESM module format
- Zero runtime dependencies
