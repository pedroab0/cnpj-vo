/**
 * @fileoverview CNPJ Factory Helper: validateAlphanumeric
 *
 * Implements format and check digit validation for the Brazilian alphanumeric CNPJ.
 *
 * @module domain/value-objects/cnpj/factory/helpers/validateAlphanumeric
 */

import { CNPJ_LENGTH, REGEX_ALPHANUMERIC_12, REGEX_TWO_DIGITS } from '../../constants'
import { hasValidCheckDigits } from './validateNumericCNPJ'

/**
 * Validates alphanumeric CNPJ pattern and DVs (check digits).
 * 
 * Format: 12 alphanumeric characters [A-Z0-9] + 2 numeric digits [0-9]
 * The DVs use the same modulo-11 algorithm as numeric CNPJs (IN RFB 2.229/2024).
 * 
 * @param cnpj - Normalized 14 character string
 * @returns true if pattern and check digits are valid, false otherwise
 */
export function validateAlphanumericPattern(cnpj: string): boolean {
  if (cnpj.length !== CNPJ_LENGTH) return false

  const first12 = cnpj.substring(0, 12)
  if (!REGEX_ALPHANUMERIC_12.test(first12)) return false

  const last2 = cnpj.substring(12)
  if (!REGEX_TWO_DIGITS.test(last2)) return false

  return hasValidCheckDigits(cnpj)
}
