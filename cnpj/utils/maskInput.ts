/**
 * @fileoverview CNPJ Utility Function: maskInput
 *
 * Implements real-time input masking logic for form fields.
 *
 * @module domain/value-objects/cnpj/utils/maskInput
 */

import { normalize } from './normalize'

/**
 * Applies progressive masking for real-time input as user types
 * 
 * Shows partial mask based on current input length:
 * - 1-2 chars: XX
 * - 3-5 chars: XX.XXX
 * - 6-8 chars: XX.XXX.XXX
 * - 9-12 chars: XX.XXX.XXX/XXXX
 * - 13-14 chars: XX.XXX.XXX/XXXX-XX
 * 
 * Use this for form input fields with onChange handlers to provide
 * real-time formatting feedback to users.
 * 
 * @param input - Input string being typed
 * @returns Masked string with appropriate formatting for current length
 * 
 * @example
 * maskInput('') // -> ''
 * maskInput('1') // -> '1'
 * maskInput('12') // -> '12'
 * maskInput('123') // -> '12.3'
 * maskInput('1234') // -> '12.34'
 * maskInput('12345') // -> '12.345'
 * maskInput('123456') // -> '12.345.6'
 * maskInput('1234567') // -> '12.345.67'
 * maskInput('12345678') // -> '12.345.678'
 * maskInput('123456789') // -> '12.345.678/9'
 * maskInput('1234567890') // -> '12.345.678/90'
 * maskInput('12345678901') // -> '12.345.678/901'
 * maskInput('123456789012') // -> '12.345.678/9012'
 * maskInput('1234567890123') // -> '12.345.678/9012-3'
 * maskInput('12345678901234') // -> '12.345.678/9012-34'
 */
export function maskInput(input: string): string {
  if (!input) return ''

  const normalized = normalize(input)
  const length = normalized.length

  if (length <= 2) return normalized
  
  if (length <= 5) return `${normalized.slice(0, 2)}.${normalized.slice(2)}`

  if (length <= 8) return `${normalized.slice(0, 2)}.${normalized.slice(2, 5)}.${normalized.slice(5)}`

  if (length <= 12) return `${normalized.slice(0, 2)}.${normalized.slice(2, 5)}.${normalized.slice(5, 8)}/${normalized.slice(8)}`

  return `${normalized.slice(0, 2)}.${normalized.slice(2, 5)}.${normalized.slice(5, 8)}/${normalized.slice(8, 12)}-${normalized.slice(12, 14)}`
}
