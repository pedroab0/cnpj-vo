/**
 * @fileoverview CNPJ Utility Function: format
 *
 * Implements the format string utility function to apply the standard
 * XX.XXX.XXX/XXXX-XX mask to CNPJs.
 *
 * @module domain/value-objects/cnpj/utils/format
 */

import { CNPJ_LENGTH, REGEX_FORMAT_GROUPS } from '../constants'
import { normalize } from './normalize'

/**
 * Formats CNPJ string with standard Brazilian mask: XX.XXX.XXX/XXXX-XX
 * 
 * Works for both numeric and alphanumerics CNPJs:
 * - Numeric: 12.345.678/0001-95
 * - Alphanumeric: AB.12C.345/D678-90
 * 
 * If input is shorter than 14 characters, returns input unchanged.
 * If input is longer than 14 characters, truncates to 14.
 * 
 * Use cases:
 * - Display formatting in UI components
 * - Formatting API responses for display
 * - Progressive input formatting
 * 
 * @param input - CNPJ string (with or without formatting)
 * @returns Formatted CNPJ string with mask (XX.XXX.XXX/XXXX-XX), or original if too short
 * 
 * @example
 * format('11222333000181') // -> '11.222.333/0001-81'
 * format('AB12C345D67890') // -> 'AB.12C.345/D678-90'
 * format('11.222.333/0001-81') // -> '11.222.333/0001-81' (already formatted, unchanged)
 * format('12345') // -> '12345' (too short, unchanged)
 * format('1234567890123456') // -> '12345678901234' (too long, truncated)
 */
export function format(input: string): string {
  if (!input) return ''

  const normalized = normalize(input)

  if (normalized.length < CNPJ_LENGTH) return input

  return normalized.replace(REGEX_FORMAT_GROUPS, '$1.$2.$3/$4-$5')
}
