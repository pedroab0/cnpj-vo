import { CNPJ } from '../cnpj/index'
import { cnpjTransformSchema } from '../cnpj/schemas'

describe('CNPJ Schemas', () => {
  describe('cnpjTransformSchema - Transform to Value Object', () => {
    describe('Transform to VO', () => {
      const schema = cnpjTransformSchema()

      it('should transform numeric CNPJ to VO', () => {
        const result = schema.safeParse('11222333000181')
        expect(result.success).toBe(true)
        if (result.success) {
          expect(result.data.getType()).toBe('numeric')
        }
      })

      it('should transform alphanumeric CNPJ to VO', () => {
        const result = schema.safeParse('AB12C345D67854')

        const { data, success } = result

        expect(success).toBe(true)

        if (success) {
          expect(CNPJ.is(data)).toBe(true)
          expect(data.getValue()).toBe('AB12C345D67854')
          expect(data.getFormatted()).toBe('AB.12C.345/D678-54')
          expect(data.getType()).toBe('alphanumeric')
          expect(data.isValid()).toBe(true)
          expect(data.isEmpty()).toBe(false)
          expect(data.equals(CNPJ.create('AB12C345D67854'))).toBe(true)
        }
      })

      it('should transform formatted alphanumeric CNPJ to VO', () => {
        const result = schema.safeParse('AB.12C.345/D678-54')

        const { data, success } = result

        expect(success).toBe(true)

        if (success) {
          expect(CNPJ.is(data)).toBe(true)
          expect(data.getValue()).toBe('AB12C345D67854')
          expect(data.getFormatted()).toBe('AB.12C.345/D678-54')
          expect(data.getType()).toBe('alphanumeric')
          expect(data.isValid()).toBe(true)
          expect(data.isEmpty()).toBe(false)
          expect(data.equals(CNPJ.create('AB12C345D67854'))).toBe(true)
        }
      })

      it('should transform formatted numeric CNPJ to VO', () => {
        const result = schema.safeParse('11.222.333/0001-81')

        const { data, success } = result

        expect(success).toBe(true)

        if (success) {
          expect(CNPJ.is(data)).toBe(true)
          expect(data.getValue()).toBe('11222333000181')
          expect(data.getFormatted()).toBe('11.222.333/0001-81')
          expect(data.getType()).toBe('numeric')
          expect(data.isValid()).toBe(true)
          expect(data.isEmpty()).toBe(false)
          expect(data.equals(CNPJ.create('11222333000181'))).toBe(true)
        }
      })

      it('should normalize lowercase to uppercase in VO', () => {
        const result = schema.safeParse('ab12c345d67854')

        const { data, success } = result

        expect(success).toBe(true)

        if (success) {
          expect(CNPJ.is(data)).toBe(true)
          expect(data.getValue()).toBe('AB12C345D67854')
          expect(data.getFormatted()).toBe('AB.12C.345/D678-54')
          expect(data.getType()).toBe('alphanumeric')
          expect(data.isValid()).toBe(true)
          expect(data.isEmpty()).toBe(false)
          expect(data.equals(CNPJ.create('AB12C345D67854'))).toBe(true)
        }
      })
    })

    describe('Alphanumeric check digits', () => {
      it.each([
        ['required', cnpjTransformSchema('CNPJ inválido')],
        ['notRequired', cnpjTransformSchema('CNPJ inválido', true)]
      ])('should verify them when the field is %s', (_, schema) => {
        for (const input of ['12.ABC.345/01DE-35', '12ABC34501DE35', '12abc34501de35']) {
          expect(schema.parse(input).getValue()).toBe('12ABC34501DE35')
        }

        for (const input of ['12.ABC.345/01DE-45', '12.ABC.345/01DE-36']) {
          const result = schema.safeParse(input)
          expect(result.success).toBe(false)
          expect(result.error?.issues[0].message).toBe('CNPJ inválido')
        }
      })
    })

    describe('Value Object methods accessibilty', () => {
      const schema = cnpjTransformSchema()
      
      it('should provide all VO methods', () => {
        const result = schema.safeParse('11222333000181')

        expect(result.success).toBe(true)

        if (result.success) {
          const cnpj = result.data

          // Factory methods
          expect(typeof cnpj.getValue).toBe('function')
          expect(typeof cnpj.getFormatted).toBe('function')
          expect(typeof cnpj.getType).toBe('function')
          expect(typeof cnpj.isValid).toBe('function')
          expect(typeof cnpj.isEmpty).toBe('function')
          expect(typeof cnpj.equals).toBe('function')
          expect(typeof cnpj.toString).toBe('function')
          expect(typeof cnpj.toJSON).toBe('function')          
        }
      })

      it('should allow VO comparison with equals()', () => {
        const result1 = schema.safeParse('11.222.333/0001-81')
        const result2 = schema.safeParse('11222333000181')

        expect(result1.success).toBe(true)
        expect(result2.success).toBe(true)

        if (result1.success && result2.success) {
          expect(result1.data.equals(result2.data)).toBe(true)
        }
      })
    })

    describe('Custom error messages', () => {
      it('should use custom error message', () => {
        const schema = cnpjTransformSchema('CNPJ inválido')

        const result = schema.safeParse('invalid')

        expect(result.success).toBe(false)

        if (!result.success) {
          expect(result.error.issues.some(issue => issue.message === 'CNPJ inválido')).toBe(true)
        }
      })
    })

    describe('notRequired option', () => {
      const schema = cnpjTransformSchema('CNPJ Inválido', true)

      it('should allow empty string and transform to empty VO', () => {
        const result = schema.safeParse('')
        expect(result.success).toBe(true)
        if (result.success) {
          expect(result.data.isEmpty()).toBe(true)
          expect(result.data.isValid()).toBe(false)
        }
      })

      it('should allow null and transform to empty VO', () => {
        const result = schema.safeParse(null)
        expect(result.success).toBe(true)
        if (result.success) {
          expect(result.data.isEmpty()).toBe(true)
        }
      })

      it('should allow undefined and transform to empty VO', () => {
        const result = schema.safeParse(undefined)
        expect(result.success).toBe(true)
        if (result.success) {
          expect(result.data.isEmpty()).toBe(true)
        }
      })

      it('should still validate normal invalid inputs', () => {
        const result = schema.safeParse('invalid')
        expect(result.success).toBe(false)
      })

      it('should still validate normal valid inputs', () => {
        const result = schema.safeParse('11222333000181')
        expect(result.success).toBe(true)
        if (result.success) {
          expect(result.data.isValid()).toBe(true)
          expect(result.data.getValue()).toBe('11222333000181')
        }
      })
    })
  })
})