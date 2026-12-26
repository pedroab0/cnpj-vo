import { validateAlphanumericPattern } from '../../cnpj/factory/helpers/validateAlphanumeric'

describe('CNPJ Factory Helper - validateAlphanumericPattern()', () => {
  it.each([
    ['official Receita Federal example', '12ABC34501DE35'],
    ["only letter 'A'", 'AAAAAAAAAAAA45'],
    ["only letter 'Z'", 'ZZZZZZZZZZZZ62'],
    ['remainders 0 and 0', 'AZ000060000100'],
    ['remainders 0 and 1', 'AZ000007000100'],
    ['remainders 1 and 0', 'AZ000023000100'],
    ['remainders 1 and 1', 'AZ000150000100']
  ])('should accept right check digits: %s', (_, cnpj) => {
    expect(validateAlphanumericPattern(cnpj)).toBe(true)
  })

  it.each([
    ['first digit', '12ABC34501DE45'],
    ['second digit', '12ABC34501DE36'],
    ['both digits', 'AB12C345D67890']
  ])('should reject wrong check digits: %s', (_, cnpj) => {
    expect(validateAlphanumericPattern(cnpj)).toBe(false)
  })

  it.each([
    ['length', '12ABC34501DE3'],
    ['character', '12abc34501DE35'],
    ['letter as check digit', '12ABC34501DE3X']
  ])('should reject wrong format: %s', (_, cnpj) => {
    expect(validateAlphanumericPattern(cnpj)).toBe(false)
  })
})
