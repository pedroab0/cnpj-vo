# CNPJ Value Object Usage Guidelines

This directory contains the immutable, branded Brazilian CNPJ (company tax ID) Value Object supporting both standard numeric and alphanumeric formats.

## 1. Creation and Instantiation
- Always create CNPJ VOs using factory functions. Never instantiate plain objects or use classes:
  - `CNPJ.create(rawString)`: Normalizes and builds a CNPJ VO.
  - `CNPJ.fromUnknown(mixed)`: Deserializes strings, arrays, or numbers.
  - `CNPJ.empty()`: Returns an empty, invalid CNPJ state (e.g. for default form values).

## 2. API & Public Interface
The `CNPJ` Value Object exposes the following readonly properties and methods:
- `cnpj.value`: The normalized, unformatted 14-char string.
- `cnpj.type`: `'numeric' | 'alphanumeric' | 'invalid'`.
- `cnpj.valid`: Boolean representing validation status.
- `cnpj.isValid()`: Returns true if validation succeeded.
- `cnpj.isEmpty()`: Returns true if value is `""`.
- `cnpj.getFormatted()`: Returns formatted mask (`XX.XXX.XXX/XXXX-XX`).
- `cnpj.equals(other)`: Checks logical value equality. Always use `cnpj1.equals(cnpj2)` instead of reference equality (`===`).
- `cnpj.toString()`: Coerces to formatted string representation.
- `cnpj.toJSON()`: Serializes to raw unformatted string value.

## 3. Quick Utilities
For lightweight operations on raw strings without instantiating objects:
- `CNPJ.isValid(rawString)`: Validates format (with/without mask) and check digits, for both numeric and alphanumeric CNPJs.
- `CNPJ.format(rawString)`: Masks raw alphanumeric or numeric inputs.
- `CNPJ.normalize(rawString)`: Removes formatting and normalizes letter cases.
- `CNPJ.maskInput(rawString)`: Applies mask progressively for input fields.

## 4. Zod and Form Integration
Use `cnpjTransformSchema(message?, notRequired?)` from `./schemas` to validate and transform inputs directly into Value Objects inside Zod schema models:
- Pass `true` as the second parameter (`notRequired`) to map empty/null/undefined inputs directly to `CNPJ.empty()` instead of failing validation.
