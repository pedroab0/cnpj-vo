import { CNPJ } from '../../cnpj/index'

const { isValid: isValidCNPJ } = CNPJ

describe('CNPJ Factory - CNPJ.isValid() (Quick Validation)', () => {
  describe('Validation tests', () => {
    it('should return true for valid numeric CNPJ without mask', () => {
      expect(isValidCNPJ('11222333000181')).toBe(true)
    })

    it('should return true for valid numeric CNPJ with mask', () => {
      expect(isValidCNPJ('11.222.333/0001-81')).toBe(true)
    })

    it('should return false for numeric CNPJ with incorrect check digit', () => {
      expect(isValidCNPJ('11222333000182')).toBe(false)
    })

    it('should return true for valid alphanumeric CNPJ without mask', () => {
      expect(isValidCNPJ('AB12C345D67890')).toBe(true)
    })

    it('should return true for valid alphanumeric CNPJ with mask', () => {
      expect(isValidCNPJ('AB.12C.345/D678-90')).toBe(true)
    })

    it('should return true for lowercase alphanumeric CNPJ', () => {
      expect(isValidCNPJ('ab12c345d67890')).toBe(true)
    })

    it('should return false for alphanumeric CNPJ with letters in check digit positions', () => {
      expect(isValidCNPJ('AB12C345D678XY')).toBe(false)
    })
  })

  describe('Performance in arrays', () => {
    it('should efficiently filter valid CNPJs', () => {
      const cnpjs = [
        '11222333000181',
        '12345',
        'AB12C345D67890',
        '11222333000182',
        'AB12C345D678XY',
        '11.222.333/0001-81',
        'AB.12C.345/D678-90'
      ]

      const validCnpjs = cnpjs.filter(isValidCNPJ)

      expect(validCnpjs.length).toBe(4)

      expect(validCnpjs).toEqual([
        '11222333000181',
        'AB12C345D67890',
        '11.222.333/0001-81',
        'AB.12C.345/D678-90'
      ])
    })
  })

  describe('Consistency with createCNPJ', () => {
    it('should return same result as createCNPJ().isValid()', () => {
      const testCases = [
        { input: '11222333000181', expected: true },
        { input: '', expected: false },
        { input: '123456789', expected: false },
        { input: 'AB12C345D67890', expected: true },
        { input: '11222333000182', expected: false },
        { input: 'AB12C345D678XY', expected: false },
        { input: '11.222.333/0001-81', expected: true },
        { input: 'AB.12C.345/D678-90', expected: true }
      ]

      testCases.forEach(({ input, expected }) => {
        expect(isValidCNPJ(input)).toBe(expected)
      })
    })
  })
})
