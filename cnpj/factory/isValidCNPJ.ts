/**
 * @fileoverview CNPJ Factory Function: isValidCNPJ
 *
 * Implements a lightweight, pure validation check for CNPJ format and check digits
 * (both numeric and alphanumeric) without instantiating a Value Object.
 *
 * @module domain/value-objects/cnpj/factory/isValidCNPJ
 */

import { CNPJ_LENGTH, REGEX_NUMERIC_CNPJ } from '../constants'
import { normalize } from '../utils'
import { validateNumericCNPJ } from './helpers/validateNumericCNPJ'
import { validateAlphanumericPattern } from './helpers/validateAlphanumeric'

/**
 * Validates CNPJ without creating Value Object (performance optimization).
 * 
 * Use when only boolean result is needed without VO methods.
 * More efficient for batch validation or conditional checks.
 * 
 * @param input - Raw CNPJ string (may include formatting)
 * @returns true if CNPJ is valid, otherwise false
 * 
 * @example
 * // Conditional validation
 * if (isValidCNPJ('11.222.333/0001-81')) {
 *  processValidCNPJ()
 * }
 * 
 * @example
 * // Batch filtering
 * const valid = cnpjList.filter(val => isValidCNPJ(val))
 */
export function isValidCNPJ(input: string): boolean {
  if (!input) return false
  
  const normalized = normalize(input)

  if (normalized.length !== CNPJ_LENGTH) return false

  const isNumeric = REGEX_NUMERIC_CNPJ.test(normalized)

  if (isNumeric) {
    return validateNumericCNPJ(normalized)
  }

  return validateAlphanumericPattern(normalized)
}
