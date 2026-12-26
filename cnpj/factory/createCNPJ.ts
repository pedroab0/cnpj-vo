/**
 * @fileoverview CNPJ Factory Function: createCNPJ
 *
 * Implements the createCNPJ factory function that instantiates a CNPJ Value Object
 * from a raw input string, auto-detecting format types.
 *
 * @module domain/value-objects/cnpj/factory/createCNPJ
 */

import { CNPJ_LENGTH, REGEX_NUMERIC_CNPJ, CNPJ_TYPES } from '../constants'
import { CNPJ as CNPJValueObject } from '../types'
import { normalize } from '../utils'
import { emptyCNPJ } from './emptyCNPJ'
import { createCNPJObject } from './helpers/createCNPJObject'
import { validateNumericCNPJ } from './helpers/validateNumericCNPJ'
import { validateAlphanumericPattern } from './helpers/validateAlphanumeric'

/**
 * Creates a CNPJ Value Object with validation and normalization
 * 
 * Automatically detects numeric (14 digits with DV) or alphanumeric
 * (12 alphanumeric + 2 digits of DV) format based on input.
 * 
 * @param input - Raw CNPJ string (formatted or unformatted)
 * @return Immutable CNPJ object with validation state
 * 
 * @example
 * // Numeric CNPJ
 * const cnpj = createCNPJ('11.222.333/0001-81')
 * // -> cnpj.getType() === 'numeric'
 */
export function createCNPJ(input: string): CNPJValueObject {
  if (!input) return emptyCNPJ()

  const normalized = normalize(input);
  
  if (normalized.length !== CNPJ_LENGTH) {
    return createCNPJObject(normalized, CNPJ_TYPES.INVALID, false)
  }

  const isNumeric = REGEX_NUMERIC_CNPJ.test(normalized);

  if (isNumeric) {
    const isValid = validateNumericCNPJ(normalized)

    return createCNPJObject(
      normalized,
      isValid ? CNPJ_TYPES.NUMERIC : CNPJ_TYPES.INVALID,
      isValid
    )
  }

  const isValid = validateAlphanumericPattern(normalized)

  return createCNPJObject(
    normalized,
    isValid ? CNPJ_TYPES.ALPHANUMERIC : CNPJ_TYPES.INVALID,
    isValid
  )
}
