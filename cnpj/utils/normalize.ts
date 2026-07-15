/**
 * @fileoverview CNPJ Utility Function: normalize
 *
 * Implements the normalize string utility function to strip formatting
 * and clean raw input CNPJ strings.
 *
 * @module domain/value-objects/cnpj/utils/normalize
 */

import { REGEX_NON_ALPHANUMERIC } from '../constants'

/** 
 * Normalizes CNPJ string by removing formatting and converting to uppercase
 * 
 * Normalization process:
 * - Trims leading/trailing whitespace
 * - Removes all non-alphanumeric characters (dots, slashes, dashes, spaces)
 * - Converts letters to uppercase
 * 
 * Use this before
 * - Creating a CNPJ value object
 * - Comparing CNPJ strings
 * - Storing in database/localStorage
 * - Sending to API
 * 
 * @param input - CNPJ string (with or without formatting)
 * @returns Normalized CNPJ string (uppercase alphanumerics only)
 * 
 * @example
 * normalize('11.222.333/0001-81') // -> '11222333000181'
 * normalize('AB.12C.345/D678-90') // -> 'AB12C345D67890'
 * normalize('   ab12c345d67890   ') // -> 'AB12C345D67890'
 * normalize('11-222-333-0001-81') // -> '11222333000181'
 */
export function normalize(input: string): string {
  if (!input) return ''

  return input
    .trim()
    .replace(REGEX_NON_ALPHANUMERIC, '')
    .toUpperCase()
}
