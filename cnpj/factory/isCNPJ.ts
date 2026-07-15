/**
 * @fileoverview CNPJ Factory Function: isCNPJ
 *
 * Implements the type guard function isCNPJ to narrow unknown values
 * to a CNPJ Value Object type using branded properties.
 *
 * @module domain/value-objects/cnpj/factory/isCNPJ
 */

import { CNPJ as CNPJValueObject, CNPJ_BRAND } from '../types'

/**
 * Type guard to check if unknown value is a CNPJ Value Object.
 * 
 * Uses branded type pattern for runtime type identification.
 * Essential for safely narrowing types before accessing CNPJ methods.
 * 
 * @param obj - Value to check.
 * @returns true if `obj` is a CNPJ object with brand, false otherwise
 * 
 * @example
 * if (isCNPJ(unknownValue)) {
 *  // TypeScript now knows it's a CNPJ
 *  console.log(unknownValue.getFormatted())
 * }
 */
export function isCNPJ(obj: unknown): obj is CNPJValueObject {
  return (
    obj !== null &&
    typeof obj === 'object' &&
    CNPJ_BRAND in obj &&
    (obj as Record<symbol, unknown>)[CNPJ_BRAND] === true
  )
}
