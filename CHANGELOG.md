# Changelog

All notable changes to this project are documented in this file.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project adheres to [Semantic Versioning](https://semver.org/).

## [Unreleased]

## [1.0.2] - 2026-12-26

### Fixed
- Alphanumeric CNPJs now have their check digits verified, with the mod-11 rule of IN RFB 2.229/2024 (each character is worth its ASCII code minus 48). Before, only the format was checked, so **alphanumeric CNPJs with wrong check digits, accepted until now, are now invalid** in `CNPJ.create`, `CNPJ.fromUnknown`, `CNPJ.isValid` and `cnpjTransformSchema`. Numeric CNPJs are not affected.
- If you copied the code with the CLI, run `npx cnpj-vo update` to get this fix (it overwrites local edits to the copied files; use `npx cnpj-vo@latest update` if `npx` has an older version cached).
- `update --diff` and `add --force --diff` now show the differences. They only listed the files as overwritten.
- README and `AGENTS.md`: `notRequired` is the second parameter of `cnpjTransformSchema`, `cnpjTransformSchema(message, true)`, not an options object.
- CLI: file paths are shown with `/` on Windows too.

## [1.0.1] - 2026-12-10

### Changed
- README: expanded installation guide comparing the npm package and the `npx` copy mode, with import/subpath tables, module table, all CLI commands and options, how existing files are handled, and typical workflows.
- README: "zero-dependency" reworded to "zero-runtime-dependency" (`zod` is an optional peer dependency).

## [1.0.0] - 2026-12-09

First public release.

### Added
- Immutable, branded CNPJ Value Object (closure factories, `Symbol.for('@domain/cnpj')` brand) supporting numeric (mod-11) and alphanumeric CNPJs.
- Factories and guards: `CNPJ.create`, `fromUnknown`, `empty`, `is`, `isValid`.
- String utilities: `format`, `isFormatted`, `maskInput`, `normalize`.
- Zod schema `cnpjTransformSchema` with `notRequired` support.
- npm package with ESM/CJS builds, types and subpath exports: `cnpj-vo`, `cnpj-vo/utils`, `cnpj-vo/zod` (`zod` is an optional peer dependency).
- shadcn-style CLI (`npx cnpj-vo`): `add`, `update`, `status [--check]`, `list`; modules `utils`, `core`, `zod` and optional `docs`; options `--dir`, `--force`, `--yes`, `--dry-run`, `--diff`, `--quiet`, `--lang`, `--help`, `--version`; interactive module picker; generated `index.ts` honoring `tsconfig` path aliases; English and Portuguese output.
- Test suite for the Value Object and the CLI (including a manifest-sync guard).

[Unreleased]: https://github.com/pedroab0/cnpj-vo/compare/v1.0.2...HEAD
[1.0.2]: https://github.com/pedroab0/cnpj-vo/compare/v1.0.1...v1.0.2
[1.0.1]: https://github.com/pedroab0/cnpj-vo/compare/v1.0.0...v1.0.1
[1.0.0]: https://github.com/pedroab0/cnpj-vo/releases/tag/v1.0.0
