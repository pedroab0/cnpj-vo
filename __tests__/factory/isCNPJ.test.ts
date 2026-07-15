import { CNPJ } from '../../cnpj/index'

const { create: createCNPJ, is: isCNPJ, empty: emptyCNPJ } = CNPJ

describe('CNPJ Factory - CNPJ.is() (Type Guard)', () => {
  it('should return true for valid CNPJ objects', () => {
    const cnpj = createCNPJ('11222333000181')
    expect(isCNPJ(cnpj)).toBe(true)
  })

  it('should return true for invalid CNPJ objects', () => {
    const cnpj = createCNPJ('invalid')
    expect(isCNPJ(cnpj)).toBe(true)
  })

  it('should return true for empty CNPJ', () => {
    expect(isCNPJ(emptyCNPJ())).toBe(true)
  })

  it('should return false for plain objects without brand', () => {
    const fake = {
      value: '11222333000181',
      isValid: () => true
    }
    expect(isCNPJ(fake)).toBe(false)
  })

  it('should return false for null', () => {
    expect(isCNPJ(null)).toBe(false)
  })

  it('should return false for undefined', () => {
    expect(isCNPJ(undefined)).toBe(false)
  })

  it('should return false for primitives', () => {
    expect(isCNPJ('11222333000181')).toBe(false)
    expect(isCNPJ(11222333000181)).toBe(false)
    expect(isCNPJ(true)).toBe(false)
    expect(isCNPJ(false)).toBe(false)
  })

  it('should narrow type correctly in TypeScript', () => {
    const value: unknown = createCNPJ('11222333000181')

    if (isCNPJ(value)) {
      expect(value.getValue()).toBe('11222333000181')
      expect(value.getType()).toBe('numeric')
      expect(value.getFormatted()).toBe('11.222.333/0001-81')
      expect(value.isValid()).toBe(true)
    } else {
      fail('Should have been a CNPJ')
    }
  })
})
