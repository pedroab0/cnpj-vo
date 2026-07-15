/**
 * @fileoverview CNPJ Factory Helper: validateAlphanumeric
 *
 * Implements structural pattern matches for the Brazilian alphanumeric CNPJ structure.
 *
 * @module domain/value-objects/cnpj/factory/helpers/validateAlphanumeric
 */

import { CNPJ_LENGTH, REGEX_ALPHANUMERIC_12, REGEX_TWO_DIGITS } from '../../constants'

/**
 * Validates alphanumeric CNPJ pattern (no DV algorithm).
 * 
 * Format: 12 alphanumeric characters [A-Z0-9] + 2 numeric digits [0-9]
 * Unlike numeric CNPJs, alphanumeric format only validates pattern structure,
 * not check digits (no DV algorithm defined by Receita Federal yet).
 * 
 * @param cnpj - Normalized 14 character string
 * @returns true if matches alphanumeric pattern, false otherwise
 */
export function validateAlphanumericPattern(cnpj: string): boolean {
  if (cnpj.length !== CNPJ_LENGTH) return false

  const first12 = cnpj.substring(0, 12)
  if (!REGEX_ALPHANUMERIC_12.test(first12)) return false

  const last2 = cnpj.substring(12)
  if (!REGEX_TWO_DIGITS.test(last2)) return false
  
  return true
}
