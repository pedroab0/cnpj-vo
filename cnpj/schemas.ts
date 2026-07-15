/**
 * @fileoverview CNPJ Zod Validation Schema
 *
 * Provides Zod schema definition for parsing and transforming raw CNPJ input strings
 * into structured CNPJ Value Objects. Handles optional/required validation rules.
 *
 * @module domain/value-objects/cnpj/schemas
 */

import { z } from 'zod'
import { CNPJ } from './index'

/**
 * Creates Zod schema that transforms input string into CNPJ Value Object.
 * 
 * Use when form needs access to VO methods (.getFormatted(), .getValue, etc...).
 * 
 * Performance optimization: Validates input first (lightweight) before creating
 * Value Object (expensive). This avoids creating VOs for invalid inputs.
 * 
 * Use cases:
 * - Forms with computed values from CNPJ (formatting, type checking)
 * - State management requiring VO methods
 * - Components needing VO equality checks
 * 
 * @param message - Custom error message when validation fails
 * @param notRequired - If true, permits empty string, null, or undefined and transforms them to an empty CNPJ Value Object (CNPJ.empty()) instead of failing validation.
 * 
 * @example
 * const schema = z.object({
 *  cnpj: cnpjTransformSchema()
 * })
 * 
 * const result = schema.parse({ cnpj: '11.222.333/0001-81' })
 * // -> result.cnpj.getFormatted() === '11.222.333/0001-81'
 * // -> result.cnpj.getValue() === '11222333000181'
 * 
 * @returns Zod schema with transform function
 */
export function cnpjTransformSchema(
  message: string = 'CNPJ Inválido', notRequired: boolean = false
) {
  if (notRequired) {
    return z
      .preprocess((val) => (val === null || val === undefined) ? '' : String(val), z.string())
      .refine((val) => val === '' || CNPJ.isValid(val), { message })
      .transform((val) => val === '' ? CNPJ.empty() : CNPJ.create(val))
  }

  return z
    .string({ required_error: 'Campo obrigatório' })
    .min(1, 'Campo obrigatório')
    .refine((val) => CNPJ.isValid(val), { message })
    .transform((val) => CNPJ.create(val))
}
