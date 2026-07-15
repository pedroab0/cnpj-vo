/**
 * @fileoverview CNPJ Factory Helper: validateNumericCNPJ
 *
 * Implements modulo-11 calculation check for standard numeric CNPJs.
 *
 * @module domain/value-objects/cnpj/factory/helpers/validateNumericCNPJ
 */

import { CNPJ_LENGTH, REGEX_NUMERIC_PATTERN } from '../../constants'

/**
 * Validates numeric CNPJ using Brazilian DV (check digit) algorithm.
 * 
 * Calculates two check digits using weighted modulo-11 algorithm with
 * specific factors defined by Brazilian tax authority (Receita Federal).
 * Rejects sequential patterns (00000000000000, 11111111111111, etc...).
 * 
 * Algorithm:
 * 1. First DV: multiply first 12 digits by [5,4,3,2,9,8,7,6,5,4,3,2], sum, mod 11
 * 2. Second DV: multiply first 12 digits + first DV by [6,5,4,3,2,9,8,7,6,5,4,3,2], sum, mod 11
 * 3. If remainder < 2, DV = 0; otherwise DV = 11 - remainder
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

  const calculateDV = (numbers: number[], factors: number[]) => {
    const sum = numbers.reduce((acc, value, index) => {
      return acc + value * factors[index]
    }, 0)

    const rest = sum % 11

    return rest < 2 ? 0 : 11 - rest
  }

  const firstFactors = [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]
  const secondFactors = [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]

  const cnpjNumbers = Array.from(cnpj, Number)

  const firstDigit = calculateDV(cnpjNumbers.slice(0, 12), firstFactors)
  const secondDigit = calculateDV([...cnpjNumbers.slice(0, 12), firstDigit], secondFactors)

  const generatedCNPJ = [...cnpjNumbers.slice(0, 12), firstDigit, secondDigit]

  const isValid =
    generatedCNPJ.length === cnpjNumbers.length &&
    generatedCNPJ.every((digit, index) => digit === cnpjNumbers[index])

  return isValid
}
