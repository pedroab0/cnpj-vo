# Project Guidelines - cnpj-vo

This document outlines the architectural patterns, styling rules, and guidelines for AI agents working in this repository.

## Repository Overview
`cnpj-vo` is a lightweight, zero-dependency TypeScript library representing the Brazilian CNPJ tax ID. It supports both classic **numeric CNPJs** (14 digits) and the new **alphanumeric CNPJs** (12 alphanumeric characters + 2 numeric digits).

---

## Architectural Principles

### 1. DDD Value Objects & Immutability
- We model the CNPJ as a Domain-Driven Design (DDD) **Value Object** rather than a database string.
- VOs must be completely **immutable** to prevent state leaks.
- We use a **functional closure factory pattern** instead of classes:
  - This avoids class inheritance complexity, reduces bundle size, and prevents prototype manipulation.
  - VOs are created via factory functions (e.g., `CNPJ.create()`, `CNPJ.fromUnknown()`).

### 2. File Organization
- Every public factory function and utility function must reside in its **own file** under a dedicated subdirectory:
  - Factories under [cnpj/factory/](file:///Users/pedrobarbosa/Projects/alphanumeric-cnpj/cnpj/factory)
  - Utilities under [cnpj/utils/](file:///Users/pedrobarbosa/Projects/alphanumeric-cnpj/cnpj/utils)
  - Validation/creation helper functions under [cnpj/factory/helpers/](file:///Users/pedrobarbosa/Projects/alphanumeric-cnpj/cnpj/factory/helpers)
- Folder entry points (`index.ts`) must act strictly as re-exporters.

### 3. Centralized Constants
- All regular expressions, standard lengths, format groups, and type names must be defined in the centralized [cnpj/constants.ts](file:///Users/pedrobarbosa/Projects/alphanumeric-cnpj/cnpj/constants.ts). Do not hardcode magic numbers or duplicate regex patterns elsewhere.

---

## Technical & Validation Rules

### 1. Validation Logic
- **Numeric CNPJ**: Standard modulo-11 checksum validation applies to the two check digits (DVs).
- **Alphanumeric CNPJ**: Matches the pattern of 12 alphanumeric characters followed by 2 numeric check digits (DVs), validated with the same modulo-11 checksum. Each character is worth its ASCII code minus 48 (`A` = 17 ... `Z` = 42), as defined by IN RFB 2.229/2024.
- **All-Numeric Rule**: If an input contains only digits, it **must** undergo modulo-11 DV checksum validation. It must not bypass checksum validation by falling back to alphanumeric pattern rules.

### 2. Brand Symbols and Type Safety
- To ensure cross-realm type safety (working across iframes, worker modules, etc.), we define thebranded property key using `Symbol.for('@domain/cnpj')`.
- Narrow values using the `isCNPJ()` type guard.

### 3. Zod Transformations
- The schema `cnpjTransformSchema` in `cnpj/schemas.ts` parses a raw string and transforms it into a `CNPJ` Value Object.
- The `notRequired` option in the schema accepts `null`, `undefined`, or `""` (empty string) and maps them to `CNPJ.empty()` instead of failing validation.

---

## Development and Test Workflow

### 1. File Documentation
- Every file must start with a descriptive JSDoc `@fileoverview` block explaining its module scope and purpose.

### 2. Test Placement and Style
- Split test files to map exactly 1-to-1 with the factory/utility modular structure under [__tests__/factory/](file:///Users/pedrobarbosa/Projects/alphanumeric-cnpj/__tests__/factory).
- Maintain 100% line coverage and test both success and edge cases (especially boundary conditions like DV check digits resolving to `0`).
