/**
 * @fileoverview CNPJ Factory Function: fromUnknown
 *
 * Implements the fromUnknown factory function to safely parse and deserialize
 * an unknown input value into a branded CNPJ Value Object.
 *
 * @module domain/value-objects/cnpj/factory/fromUnknown
 */

import { CNPJ as CNPJValueObject } from '../types'
import { isCNPJ } from './isCNPJ'
import { createCNPJ } from './createCNPJ'
import { normalize } from '../utils'

/**
 * Deserializes unknown value to CNPJ Value Object.
 * 
 * Safely converts string or already-deserialized CNPJ objects.
 * 
 * This is the recommended way to deserialize CNPJ from localStorage,
 * API responses, or any external source where the type is uncertain.
 * 
 * @param value - Unknown value to convert (string, CNPJ object, or other)
 * @return CNPJ Value Object
 * 
 * @example
 * // From localStorage (string)
 * const cnpj = fromUnknown(localStorage.getItem('cnpj'))
 * // -> CNPJ object
 * 
 * @example
 * // Already a CNPJ object
 * const cnpj = fromUnknown(existingCNPJObject)
 * // -> same CNPJ object (no conversion)
 * 
 * @example
 * // Use in deserializers
 * const data = {...parsed, cnpj: fromUnknown(parsed.cnpj)} 
 */
export function fromUnknown(value: unknown): CNPJValueObject {
  if (isCNPJ(value)) return value

  const normalized = normalize(String(value ?? ''))

  return createCNPJ(normalized)
}
