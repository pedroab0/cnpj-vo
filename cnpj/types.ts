/**
 * @fileoverview CNPJ Types and Interfaces
 *
 * Defines the branded type symbol, format discriminators, and public interface
 * for the Brazilian CNPJ Value Object. This supports type safety and value object immutability.
 *
 * @module domain/value-objects/cnpj/types
 */

import { CNPJ_TYPES } from './constants'

/**
 * Branded type symbol for runtime CNPJ type identification
 * 
 * Uses Symbol.for() for cross-realm safety (works across iframes/modules).
 * Enales type guard `isCNPJ()` to distinguish CNPJ objects from plain objects.
 */
export const CNPJ_BRAND = Symbol.for('@domain/cnpj')

/**
 * CNPJ format type discriminator
 */
export type CNPJType = typeof CNPJ_TYPES[keyof typeof CNPJ_TYPES];

/**
 * CNPJ Value Object interface.
 * 
 * Immutable object representing a Brazilian CNPJ (company tax ID) with
 * validation state and utility methods. Created via `CNPJ.create()` 
 */
export type CNPJ = {
  readonly [CNPJ_BRAND]: true
  readonly value: string
  readonly type: CNPJType
  readonly valid: boolean
  getValue(): string
  getFormatted(): string
  getType(): CNPJType
  isValid(): boolean
  isEmpty(): boolean
  equals(other: CNPJ): boolean
  toString(): string
  toJSON(): string
}
