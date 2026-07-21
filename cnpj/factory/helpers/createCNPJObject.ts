/**
 * @fileoverview CNPJ Factory Helper: createCNPJObject
 *
 * Builder helper function to construct the closure-based branded CNPJ Value Object.
 * Encapsulates properties and binds object methods to prevent modification.
 *
 * @module domain/value-objects/cnpj/factory/helpers/createCNPJObject
 */

import { REGEX_FORMAT_GROUPS } from '../../constants'
import { CNPJ as CNPJValueObject, CNPJType, CNPJ_BRAND } from '../../types'

/**
 * Creates CNPJ object using closure pattern for immutability.
 * 
 * Internal factory that constructs the Value Object with all methods
 * and readonly state. Uses closure to encapsulate values without classes.
 * 
 * @param value - Normalized CNPJ value
 * @param type - CNPJ type (numeric, alphanumeric, invalid)
 * @param valid - Whether the CNPJ is valid
 * @returns CNPJ object with branded type and utility methods
 */
export function createCNPJObject(
  value: string,
  type: CNPJType,
  valid: boolean
): CNPJValueObject {
  const cnpj: CNPJValueObject = {
    [CNPJ_BRAND]: true as const,
    value,
    type,
    valid,

    getValue() {
      return value
    },

    getFormatted() {
      if (!valid || !value) return ''
      return value.replace(REGEX_FORMAT_GROUPS, '$1.$2.$3/$4-$5') 
    },
    
    getType() {
      return type;
    },

    isValid() {
      return valid;
    },

    isEmpty() {
      return value === '';
    },

    equals(other: CNPJValueObject) {
      return value === other.value
    },

    toString() {
      return this.getFormatted();
    },

    toJSON() {
      return value;
    }
  }
  return Object.freeze(cnpj)
}
