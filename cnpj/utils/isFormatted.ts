/**
 * @fileoverview CNPJ Utility Function: isFormatted
 *
 * Implements the isFormatted string utility function to check if a CNPJ
 * string conforms to the standard mask layout.
 *
 * @module domain/value-objects/cnpj/utils/isFormatted
 */

import { REGEX_FORMATTED_CNPJ } from '../constants'

/**
 * Checks if CNPJ string has formatting mask applied
 * 
 * Validates against pattern: XX.XXX.XXX/XXXX-XX
 * where X can be letter or digit
 * 
 * Use cases:
 * - Determine if use input needs formatting
 * - Conditional formatting logic in UI
 * - Validation that formatted values are accepted
 * 
 * @param input - String to check
 * @returns true if string matches CNPJ format pattern, false otherwise
 * 
 * @example
 * isFormatted('11.222.333/0001-81') // -> true
 * isFormatted('AB.12C.345/D678-90') // -> true
 * isFormatted('11222333000181') // -> false (not formatted)
 * isFormatted('11.222.333/0001') // -> false (incomplete)
 */
export function isFormatted(input: string): boolean {
  if (!input) return false

  return REGEX_FORMATTED_CNPJ.test(input)
}
