import { CNPJ } from '../../cnpj/index'

const { create: createCNPJ, fromUnknown } = CNPJ

describe('CNPJ Factory - CNPJ.fromUnknown()', () => {
  it('should return the same object if already a CNPJ Value Object', () => {
    const cnpj = createCNPJ('11222333000181')
    const result = fromUnknown(cnpj)
    expect(result).toBe(cnpj)
  })

  it('should create valid CNPJ from valid string', () => {
    const result = fromUnknown('11222333000181')
    expect(result.isValid()).toBe(true)
    expect(result.getType()).toBe('numeric')
  })

  it('should create invalid CNPJ from invalid string', () => {
    const result = fromUnknown('invalid')
    expect(result.isValid()).toBe(false)
  })

  it('should handle null and undefined', () => {
    expect(fromUnknown(null).isEmpty()).toBe(true)
    expect(fromUnknown(undefined).isEmpty()).toBe(true)
  })

  it('should handle boolean and numeric types', () => {
    expect(fromUnknown(true).isValid()).toBe(false)
    expect(fromUnknown(11222333000181).isValid()).toBe(true)
  })

  it('should handle array and object types', () => {
    // Single-element string arrays coerce to the inner string, which makes it valid
    expect(fromUnknown(['11222333000181']).isValid()).toBe(true)
    // Multi-element arrays coerce to comma-separated values; if they don't normalize to 14 chars, it is invalid
    expect(fromUnknown(['1122', '3334']).isValid()).toBe(false)
    // Objects coerce to "[object Object]", which is invalid
    expect(fromUnknown({ cnpj: '11222333000181' }).isValid()).toBe(false)
  })
})
