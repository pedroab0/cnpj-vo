import { CNPJ } from '../cnpj'
import { cnpjTransformSchema } from '../cnpj/schemas'

/**
 * Tries the 100 possible endings of each base through every public entry point.
 * The right digits are literals, calculated outside this codebase, so a mistake
 * in the algorithm cannot hide by also being in the test.
 */
describe('CNPJ check digits: exactly one of the 100 endings is valid', () => {
  const endings = Array.from({ length: 100 }, (_, i) => String(i).padStart(2, '0'))
  const schema = cnpjTransformSchema()

  it.each([
    ['12ABC34501DE', '35', 'official Receita Federal example'],
    ['AAAAAAAAAAAA', '45', "only letter 'A'"],
    ['ZZZZZZZZZZZZ', '62', "only letter 'Z'"],
    ['AZ0000600001', '00', 'remainders 0 and 0'],
    ['AZ0001500001', '00', 'remainders 1 and 1'],
    ['BR0000170001', '97', 'remainder 2 in the first digit'],
    ['BR0000020001', '29', 'remainder 2 in the second digit'],
    ['BR0000240001', '99', 'remainder 2 in both digits'],
    ['112223330001', '81', 'numeric'],
    ['470249630001', '99', 'numeric, remainder 2 in both digits']
  ])('%s-%s (%s)', (base, digits) => {
    const accepted = (isValid: (cnpj: string) => boolean) =>
      endings.filter((ending) => isValid(base + ending))

    expect(accepted((cnpj) => CNPJ.isValid(cnpj))).toEqual([digits])
    expect(accepted((cnpj) => CNPJ.create(cnpj).isValid())).toEqual([digits])
    expect(accepted((cnpj) => CNPJ.fromUnknown(cnpj).isValid())).toEqual([digits])
    expect(accepted((cnpj) => schema.safeParse(cnpj).success)).toEqual([digits])
  })
})
