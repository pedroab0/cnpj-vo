import { createCNPJ, emptyCNPJ, isCNPJ, isValidCNPJ, fromUnknown } from "./factory";
import { format, isFormatted, maskInput, normalize } from "./utils";

/**
 * @fileoverview CNPJ Value Object Module
 * Domain-Driven Design Value Object for Brazilian CNPJ (company tax ID).
 * Implements immutability, value equality, and self-validation using
 * factory functions and closures instead of classes.

 * Supports numeric (14 digits with DV) and alphanumeric (12 chars + 2 digits).
 *
 * @example
 * import { CNPJ } from "@/domain/value-objects/cnpj"
 * 
 * const cnpj = CNPJ.create('11.222.333/0001-81')
 *
 * if (cnpj.isValid()) {
 *  console.log(cnpj.getFormatted()) // '11.222.333/0001-81'
 * }
 * 
 * @module domain/value-objects/cnpj
*/

/**
* CNPJ namespace - unified API for all CNPJ operations.
*
* Import once and access factory methods, string utilities, and validation
* through a cohesive interface.
*
* @example
* import { CNPJ } from "@/domain/value-objects/cnpj"
* 
* const cnpj = CNPJ.create('11.222.333/0001-81')
* const formatted = CNPJ.format('11222333000181') // -> '11.222.333/0001-81'
*/
export const CNPJ = {
  create: createCNPJ,
  fromUnknown: fromUnknown,
  empty: emptyCNPJ,
  is: isCNPJ,
  isValid: isValidCNPJ,

  format: format,
  isFormatted: isFormatted,
  maskInput: maskInput,
  normalize: normalize
}
export { cnpjTransformSchema } from "./schemas"
export { CNPJ_TYPES } from "./constants"

export type {
  CNPJ as CNPJValueObject,
  CNPJType,
  CNPJ_BRAND
} from "./types"
