/**
 * @fileoverview CNPJ Factory Helper: validateNumericCNPJ
 *
 * Implements the modulo-11 check digit calculation (shared with alphanumeric CNPJs)
 * and the validation of standard numeric CNPJs.
 *
 * @module domain/value-objects/cnpj/factory/helpers/validateNumericCNPJ
 */

import { CNPJ_LENGTH, REGEX_NUMERIC_PATTERN } from '../../constants'

/**
 * Checks the two DVs (check digits) of a numeric or alphanumeric CNPJ.
 * 
 * Uses the weighted modulo-11 algorithm defined by the Brazilian tax authority
 * (Receita Federal). Each character is worth its ASCII code minus 48
 * ('0'-'9' = 0-9, 'A' = 17 ... 'Z' = 42), as defined by IN RFB 2.229/2024.
 * 
 * Algorithm:
 * 1. First DV: multiply first 12 values by [5,4,3,2,9,8,7,6,5,4,3,2], sum, mod 11
 * 2. Second DV: multiply first 12 values + first DV by [6,5,4,3,2,9,8,7,6,5,4,3,2], sum, mod 11
 * 3. If remainder < 2, DV = 0; otherwise DV = 11 - remainder
 * 
 * @param cnpj - Normalized 14 character string, with its format already validated
 * @returns true if check digits are valid, false otherwise
 */
export function hasValidCheckDigits(cnpj: string): boolean {
  const calculateDV = (numbers: number[], factors: number[]) => {
    const sum = numbers.reduce((acc, value, index) => {
      return acc + value * factors[index]
    }, 0)

    const rest = sum % 11

    return rest < 2 ? 0 : 11 - rest
  }

  const firstFactors = [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]
  const secondFactors = [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]

  const values = Array.from(cnpj, (char) => char.charCodeAt(0) - 48)
  const first12 = values.slice(0, 12)

  const firstDigit = calculateDV(first12, firstFactors)
  const secondDigit = calculateDV([...first12, firstDigit], secondFactors)

  return firstDigit === values[12] && secondDigit === values[13]
}

/**
 * Validates numeric CNPJ using Brazilian DV (check digit) algorithm.
 * 
 * Rejects sequential patterns (00000000000000, 11111111111111, etc...).
 * The algorithm is described in hasValidCheckDigits.
 * 
 * @param cnpj - Normalized 14 digit string
 * @returns true if check digits are valid, false otherwise
 */
export function validateNumericCNPJ(cnpj: string): boolean {
  if (
    !cnpj ||
    typeof cnpj !== 'string' ||
    cnpj.length !== CNPJ_LENGTH ||
    !REGEX_NUMERIC_PATTERN.test(cnpj)
  ) return false

  const invalidCNPJs = [
    '00000000000000',
    '11111111111111',
    '22222222222222',
    '33333333333333',
    '44444444444444',
    '55555555555555',
    '66666666666666',
    '77777777777777',
    '88888888888888',
    '99999999999999'
  ]

  if (invalidCNPJs.includes(cnpj)) return false

  return hasValidCheckDigits(cnpj)
}
