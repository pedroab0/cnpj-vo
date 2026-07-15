/**
 * @fileoverview CNPJ Regular Expression Constants
 *
 * Centralized regex patterns used across CNPJ validation, formatting, and utility functions.
 * This avoids duplication and makes patterns easier to maintain and test.
 *
 * @module domain/value-objects/cnpj/constants
 */

/**
 * =============================================================================
 * VALIDATION PATTERNS
 * =============================================================================
 */

/**
 * Matches exactly 14 numeric digits
 * Used to detect numeric CNPJ format (with DV validation required)
 * 
 * @example
 * REGEX_NUMERIC_CNPJ.test('11222333000181') // true
 * REGEX_NUMERIC_CNPJ.test('AB12C345D67890') // false (has letters)
 * REGEX_NUMERIC_CNPJ.test('123456789') // false (too short)
 */
export const REGEX_NUMERIC_CNPJ = /^\d{14}$/

/**
 * Matches 12 alphanumeric characters (uppercase letters and digits)
 * Used to validate first 12 characters of alphanumeric CNPJ
 *
 * @example
 * REGEX_ALPHANUMERIC_12.test('AB12C345D678') // true
 * REGEX_ALPHANUMERIC_12.test('AB12C345D67') // false (too short)
 * REGEX_ALPHANUMERIC_12.test('AB12C345D67x') // false (lowercase)
 */
export const REGEX_ALPHANUMERIC_12 = /^[A-Z0-9]{12}$/

/**
 * Matches exactly 2 numeric digits
 * Used to validate last 2 digits of alphanumeric CNPJ
 *
 * @example
 * REGEX_TWO_DIGITS.test('90') // true
 * REGEX_TWO_DIGITS.test('9') // false (too short)
 * REGEX_TWO_DIGITS.test('XY') // false (not digits)
 */
export const REGEX_TWO_DIGITS = /^\d{2}$/

/**
 * Matches 14 digits (used for basic numeric validation check)
 * Less strict than REGEX_NUMERIC_CNPJ (no anchors), matches anywhere in string
 * 
 * @example
 * /\d{14}/.test('11222333000181') // true
 * /\d{14}/.test('11.222.333/0001-81') // false (has non-digits)
 */
export const REGEX_NUMERIC_PATTERN = /\d{14}/

/**
 * =============================================================================
 * FORMATTING PATTERNS
 * =============================================================================
 */

/**
 * Matches and captures CNPJ in 5 groups for formatting
 * Pattern: XXXXXXXX/XXXX-XX
 *
 * Groups:
 * - $1: First 2 characters
 * - $2: Next 3 characters
 * - $3: Next 3 characters
 * - $4: Next 4 characters
 * - $5: Last 2 characters
 * 
 * @example
 * '11222333000181'.replace(REGEX_FORMAT_GROUPS, '$1.$2.$3/$4-$5')
 * // Result: '11.222.333/0001-81'
 * 
 * 'AB12C345D67890'.replace(REGEX_FORMAT_GROUPS, '$1.$2.$3/$4-$5')
 * // Result: 'AB.12C.345/D678-90'
 */
export const REGEX_FORMAT_GROUPS = /^(\w{2})(\w{3})(\w{3})(\w{4})(\w{2}).*$/

/**
 * Matches fully formatted CNPJ string (with mask applied)
 * Pattern: XX.XXX.XXX/XXXX-XX where X can be letter or digit
 * 
 * Used to check if a CNPJ string is already formatted
 * 
 * @example
 * REGEX_FORMATTED_CNPJ.test('11.222.333/0001-81') // true
 * REGEX_FORMATTED_CNPJ.test('AB.12C.345/D678-90') // true
 * REGEX_FORMATTED_CNPJ.test('11222333000181') // false (not formatted)
 * REGEX_FORMATTED_CNPJ.test('11.222.333/0001') // false (incomplete)
 */
export const REGEX_FORMATTED_CNPJ = /^\w{2}\.\w{3}\.\w{3}\/\w{4}\-\w{2}$/

/**
 * =============================================================================
 * NORMALIZATION PATTERNS
 * =============================================================================
 */

/**
 * Matches all non-word characters (anything except letters, digits, underscore)
 * Used to strip formatting from CNPJ strings
 * 
 * Removes: dots (.), slashes (/), dashes (-), spaces, and other special characters
 * Keeps: letters (a-z, A-Z), digits (0-9), underscore (_)
 *  
 * @example
 * '11.222.333/0001-81'.replace(REGEX_NON_ALPHANUMERIC, '') // Result: '11222333000181'
 * 'AB.12C.345/D678-90'.replace(REGEX_NON_ALPHANUMERIC, '') // Result: 'AB12C345D67890'
 * '    11-222-333    '.replace(REGEX_NON_ALPHANUMERIC, '') // Result: '11222333'
 */
export const REGEX_NON_ALPHANUMERIC = /[^\w]/g

/**
 * =============================================================================
 * CONSTANTS
 * =============================================================================
 */

/**
 * Expected length of normalized CNPJ (without formatting)
 */
export const CNPJ_LENGTH = 14

/**
 * CNPJ format type constant
 */
export const CNPJ_TYPES = {
  NUMERIC: "numeric",
  ALPHANUMERIC: "alphanumeric",
  INVALID: "invalid"
} as const;
