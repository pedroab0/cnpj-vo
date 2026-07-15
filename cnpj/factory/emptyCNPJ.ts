/**
 * @fileoverview CNPJ Factory Function: emptyCNPJ
 *
 * Implements the emptyCNPJ factory function that instantiates an invalid,
 * empty CNPJ Value Object for state initialization purposes.
 *
 * @module domain/value-objects/cnpj/factory/emptyCNPJ
 */

import { CNPJ_TYPES } from '../constants'
import { CNPJ as CNPJValueObject } from '../types'
import { createCNPJObject } from './helpers/createCNPJObject'

/**
 * Creates an empty CNPJ Value Object for initialization.
 * 
 * Use for default values in forms or state initialization where
 * a CNPJ instance is required but no value exists yet.
 * 
 * @returns Invalid CNPJ with empty string value
 * 
 * @example
 * const defaultCNPJ = emptyCNPJ()
 * // -> defaultCNPJ.isEmpty() === true, defaultCNPJ.isValid() === false
 */
export function emptyCNPJ(): CNPJValueObject {
  return createCNPJObject('', CNPJ_TYPES.INVALID, false)
}
