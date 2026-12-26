import { CNPJ } from '../../cnpj/index'

const { create: createCNPJ } = CNPJ

describe('CNPJ Factory - CNPJ.create()', () => {
  describe('Numeric CNPJ format validation', () => {
    it('should create valid numeric CNPJ without mask', () => {
      const cnpj = createCNPJ('11222333000181')
      expect(cnpj.isValid()).toBe(true)
      expect(cnpj.getType()).toBe('numeric')
      expect(cnpj.getValue()).toBe('11222333000181')
    })

    it('should create valid numeric CNPJ with mask', () => {
      const cnpj = createCNPJ('11.222.333/0001-81')
      expect(cnpj.isValid()).toBe(true)
      expect(cnpj.getType()).toBe('numeric')
      expect(cnpj.getValue()).toBe('11222333000181')
    })

    it('should create invalid numeric CNPJ if DV is incorrect', () => {
      const cnpj = createCNPJ('11222333000182')
      expect(cnpj.isValid()).toBe(false)
      expect(cnpj.getType()).toBe('invalid')
    })
  })

  describe('Alphanumeric CNPJ format validation', () => {
    it('should create valid alphanumeric CNPJ without mask', () => {
      const cnpj = createCNPJ('AB12C345D67854')
      expect(cnpj.isValid()).toBe(true)
      expect(cnpj.getType()).toBe('alphanumeric')
      expect(cnpj.getValue()).toBe('AB12C345D67854')
    })

    it('should create valid alphanumeric CNPJ with mask', () => {
      const cnpj = createCNPJ('AB.12C.345/D678-54')
      expect(cnpj.isValid()).toBe(true)
      expect(cnpj.getType()).toBe('alphanumeric')
      expect(cnpj.getValue()).toBe('AB12C345D67854')
    })

    it('should handle lowercase alphanumeric input and normalize to uppercase', () => {
      const cnpj = createCNPJ('ab12c345d67854')
      expect(cnpj.isValid()).toBe(true)
      expect(cnpj.getType()).toBe('alphanumeric')
      expect(cnpj.getValue()).toBe('AB12C345D67854')
    })

    it('should reject alphanumeric CNPJ with letters in the last two positions', () => {
      const cnpj = createCNPJ('AB12C345D678XY')
      expect(cnpj.isValid()).toBe(false)
      expect(cnpj.getType()).toBe('invalid')
    })

    it.each(['12.ABC.345/01DE-35', '12ABC34501DE35', '12abc34501de35'])(
      'should accept the official Receita Federal example: %s',
      (input) => {
        const cnpj = createCNPJ(input)
        expect(cnpj.isValid()).toBe(true)
        expect(cnpj.getType()).toBe('alphanumeric')
        expect(cnpj.getValue()).toBe('12ABC34501DE35')
      }
    )

    it.each([
      ['first', '12ABC34501DE45'],
      ['second', '12ABC34501DE36']
    ])('should reject alphanumeric CNPJ if the %s DV is incorrect', (_, input) => {
      const cnpj = createCNPJ(input)
      expect(cnpj.isValid()).toBe(false)
      expect(cnpj.getType()).toBe('invalid')
      expect(cnpj.getFormatted()).toBe('')
    })
  })

  describe('Edge cases', () => {
    it('should handle empty string', () => {
      const cnpj = createCNPJ('')
      expect(cnpj.isEmpty()).toBe(true)
      expect(cnpj.isValid()).toBe(false)
    })

    it('should handle whitespace strings', () => {
      const cnpj = createCNPJ('   ')
      expect(cnpj.isEmpty()).toBe(true)
      expect(cnpj.isValid()).toBe(false)
      expect(cnpj.getValue()).toBe('')
    })

    it('should handle wrong length', () => {
      const cnpj = createCNPJ('123456789')
      expect(cnpj.isValid()).toBe(false)
    })

    it('should validate boundary check digits (first DV = 0, second DV = 0)', () => {
      const cnpj = createCNPJ('10000017000100')
      expect(cnpj.isValid()).toBe(true)
      expect(cnpj.getType()).toBe('numeric')
    })

    it('should validate boundary check digits (first DV = 0, second DV > 0)', () => {
      const cnpj = createCNPJ('10000022000105')
      expect(cnpj.isValid()).toBe(true)
      expect(cnpj.getType()).toBe('numeric')
    })

    it('should validate boundary check digits (first DV > 0, second DV = 0)', () => {
      const cnpj = createCNPJ('10000034000130')
      expect(cnpj.isValid()).toBe(true)
      expect(cnpj.getType()).toBe('numeric')
    })

    it('should reject numeric CNPJ that ends with letters', () => {
      const cnpj = createCNPJ('112223330001XX')
      expect(cnpj.isValid()).toBe(false)
      expect(cnpj.getType()).toBe('invalid')
    })
  })

  describe('Method - getFormatted()', () => {
    it('should format numeric CNPJ with mask', () => {
      const cnpj = createCNPJ('11222333000181')
      expect(cnpj.getFormatted()).toBe('11.222.333/0001-81')
    })

    it('should format alphanumeric CNPJ with mask', () => {
      const cnpj = createCNPJ('AB12C345D67854')
      expect(cnpj.getFormatted()).toBe('AB.12C.345/D678-54')
    })

    it('should return empty string for invalid CNPJ', () => {
      const cnpj = createCNPJ('invalid')
      expect(cnpj.getFormatted()).toBe('')
    })
  })

  describe('Method - equals()', () => {
    it('should return true for same normalized value', () => {
      const cnpj1 = createCNPJ('11.222.333/0001-81')
      const cnpj2 = createCNPJ('11222333000181')
      expect(cnpj1.equals(cnpj2)).toBe(true)
    })

    it('should return false for different values', () => {
      const cnpj1 = createCNPJ('11.222.333/0001-81')
      const cnpj2 = createCNPJ('11.222.333/0001-00')
      expect(cnpj1.equals(cnpj2)).toBe(false)
    })
  })

  describe('Method - toString() & toJSON()', () => {
    it('should return formatted string for toString()', () => {
      const cnpj = createCNPJ('11222333000181')
      expect(cnpj.toString()).toBe('11.222.333/0001-81')
      expect(`${cnpj}`).toBe('11.222.333/0001-81')
    })

    it('should return raw value for toJSON()', () => {
      const cnpj = createCNPJ('11222333000181')
      expect(cnpj.toJSON()).toBe('11222333000181')
      expect(JSON.stringify(cnpj)).toBe('"11222333000181"')
    })
  })

  describe('Immutability', () => {
    it('should enforce strict runtime immutability', () => {
      const cnpj = createCNPJ('11222333000181')

      expect(Object.isFrozen(cnpj)).toBe(true)

      // @ts-expect-error - mutation is caught by TypeScript compile-time checks
      expect(() => { cnpj.value = 'mutated' }).toThrow(TypeError)

      // @ts-expect-error - deletion is caught by TypeScript compile-time checks
      expect(() => { delete cnpj.valid }).toThrow(TypeError)

      expect(() => { (cnpj as any).newProp = 'extension' }).toThrow(TypeError)

      expect(() => { (cnpj as any).getValue = () => 'hijacked' }).toThrow(TypeError)

      expect(cnpj.getValue()).toBe('11222333000181')
    })
  })
})
