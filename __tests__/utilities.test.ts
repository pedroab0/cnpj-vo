import { CNPJ } from '../cnpj/index'

const { normalize, format, isFormatted, maskInput } = CNPJ

describe('CNPJ Utils', () => {
  describe('normalize()', () => {
    it('should remove formatting from numeric CNPJ', () => {
      expect((normalize('11.222.333/0001-81'))).toBe('11222333000181')
    })

    it('should remove formatting from alphanumeric CNPJ', () => {
      expect((normalize('AB.12C.345/D678-90'))).toBe('AB12C345D67890')
    })

    it('should convert lowercase to uppercase', () => {
      expect((normalize('ab12c'))).toBe('AB12C')
    })

    it('should trim whitespace', () => {
      expect((normalize(' 11222333000181 '))).toBe('11222333000181')
    })

    it('should remove all special characters', () => {
      expect((normalize('11-222-333-0001-81'))).toBe('11222333000181')
    })

    it('should return empty string for empty input', () => {
      expect((normalize(''))).toBe('')
    })

    it('should handle mixed formatting', () => {
      expect((normalize('ab.12-c345/d678 90'))).toBe('AB12C345D67890')
    })
  })

  describe('format()', () => {
    it('should format numeric CNPJ', () => {
      expect(format('11222333000181')).toBe('11.222.333/0001-81')
    })
    it('should format alphanumeric CNPJ', () => {
      expect(format('AB12C345D67890')).toBe('AB.12C.345/D678-90')
    })
    it('should format lowercase alphanumeric CNPJ', () => {
      expect(format('ab12c345d67890')).toBe('AB.12C.345/D678-90')
    })
    it('should format already formatted CNPJ', () => {
      expect(format('11.222.333/0001-81')).toBe('11.222.333/0001-81')
    })
    it('should return input if shorter than 14 characters', () => {
      expect(format('12345')).toBe('12345')
    })
    it('should return empty string for empty input', () => {
      expect(format('')).toBe('')
    })
    it('should truncate if longer than 14 characters', () => {
      expect(format('1122233300018199999999')).toBe('11.222.333/0001-81')
    })
  })
  
  describe('isFormatted()', () => {
    it('should return true for formatted numeric CNPJ', () => {
      expect(isFormatted('11.222.333/0001-81')).toBe(true)
    })
    it('should return true for formatted alphanumeric CNPJ', () => {
      expect(isFormatted('AB.12C.345/D678-90')).toBe(true)
    })
    it('should return false for unformatted CNPJ', () => {
      expect(isFormatted('11222333000181')).toBe(false)
      expect(isFormatted('AB12C345D67890')).toBe(false)
    })
    it('should return false for partial format', () => {
      expect(isFormatted('11.222.333')).toBe(false)
      expect(isFormatted('11.222.333/0001')).toBe(false)
    })
    it('should return false for empty string', () => {
      expect(isFormatted('')).toBe(false)
    })
    it('should return false for wrong format', () => {
      expect(isFormatted('11-222-333-0001-81')).toBe(false)
    })
  })

  describe('maskInput()', () => {
    it('should handle 1-2 characters', () => {
      expect(maskInput('1')).toBe('1')
      expect(maskInput('12')).toBe('12')
    })
    it('should handle 3-5 characters', () => {
      expect(maskInput('123')).toBe('12.3')
      expect(maskInput('1234')).toBe('12.34')
      expect(maskInput('12345')).toBe('12.345')
    })
    it('should handle 6-8 characters', () => {
      expect(maskInput('123456')).toBe('12.345.6')
      expect(maskInput('1234567')).toBe('12.345.67')
      expect(maskInput('12345678')).toBe('12.345.678')
    })
    it('should handle 9-12 characters', () => {
      expect(maskInput('123456789')).toBe('12.345.678/9')
      expect(maskInput('1234567890')).toBe('12.345.678/90')
      expect(maskInput('12345678901')).toBe('12.345.678/901')
      expect(maskInput('123456789012')).toBe('12.345.678/9012')
    })
    it('should handle 13-14 characters', () => {
      expect(maskInput('1234567890123')).toBe('12.345.678/9012-3')
      expect(maskInput('12345678901234')).toBe('12.345.678/9012-34')
    })
    it('should handle alphanumeric input', () => {
      expect(maskInput('AB')).toBe('AB')
      expect(maskInput('AB1')).toBe('AB.1')
      expect(maskInput('AB12C')).toBe('AB.12C')
      expect(maskInput('AB12C345')).toBe('AB.12C.345')
      expect(maskInput('AB12C345D67')).toBe('AB.12C.345/D67')
      expect(maskInput('AB12C345D678')).toBe('AB.12C.345/D678')
      expect(maskInput('AB12C345D6789')).toBe('AB.12C.345/D678-9')
      expect(maskInput('AB12C345D67890')).toBe('AB.12C.345/D678-90')
    })
    it('should normalize input before masking', () => {
      expect(maskInput('11.222.333/0001-81')).toBe('11.222.333/0001-81')
      expect(maskInput('ab12c345d67890')).toBe('AB.12C.345/D678-90')
    })
    it('should return empty string for empty input', () => {
      expect(maskInput('')).toBe('')
    })
  })
})