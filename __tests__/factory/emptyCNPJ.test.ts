import { CNPJ } from '../../cnpj/index'

const { empty: emptyCNPJ } = CNPJ

describe('CNPJ Factory - CNPJ.empty()', () => {
  it('should create an empty, invalid CNPJ object', () => {
    const cnpj = emptyCNPJ()
    expect(cnpj.isEmpty()).toBe(true)
    expect(cnpj.isValid()).toBe(false)
    expect(cnpj.getType()).toBe('invalid')
    expect(cnpj.getValue()).toBe('')
    expect(cnpj.getFormatted()).toBe('')
  })
})
