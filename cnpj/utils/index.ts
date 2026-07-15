/**
 * @fileoverview CNPJ Utilities Module Entry Point
 *
 * Exposes pure string manipulation helper functions for formatting, masking,
 * normalizing, and inspecting CNPJ strings without instantiating objects.
 *
 * @module domain/value-objects/cnpj/utils
 */

export { format } from './format'
export { isFormatted } from './isFormatted'
export { maskInput } from './maskInput'
export { normalize } from './normalize'
