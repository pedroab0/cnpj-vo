import { validateNumericCNPJ } from '../../cnpj/factory/helpers/validateNumericCNPJ'

describe('CNPJ Factory Helper - validateNumericCNPJ()', () => {
  it('should handle non-string inputs gracefully', () => {
    // @ts-expect-error
    expect(validateNumericCNPJ(null)).toBe(false)
    // @ts-expect-error
    expect(validateNumericCNPJ(123)).toBe(false)
    // @ts-expect-error
    expect(validateNumericCNPJ({})).toBe(false)
  })
})
