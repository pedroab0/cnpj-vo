import { CNPJ } from '../cnpj/index'
import { z } from 'zod'
import { cnpjTransformSchema } from '../cnpj/schemas'

const RUNS = 500000
const validNumeric = '11.222.333/0001-81'
const validAlphanumeric = 'AB.12C.345/D678-90'

console.log('🚀 Running CNPJ Value Object Performance Benchmarks...')
console.log(`Iterations per test: ${RUNS.toLocaleString()}\n`)

function runBench(name: string, fn: () => void) {
  // Warm up compiler/JIT
  for (let i = 0; i < 50000; i++) {
    fn()
  }

  const start = performance.now()
  for (let i = 0; i < RUNS; i++) {
    fn()
  }
  const end = performance.now()
  const durationMs = end - start
  const opsPerSec = Math.round((RUNS / durationMs) * 1000)

  console.log(
    `${name.padEnd(50)}: ${durationMs.toFixed(2).padStart(8)} ms (${opsPerSec.toLocaleString().padStart(12)} ops/sec)`
  )
}

// 1. CNPJ.isValid() - Quick Numeric Validation
runBench('CNPJ.isValid() - Numeric (Quick validation)', () => {
  CNPJ.isValid(validNumeric)
})

// 2. CNPJ.isValid() - Quick Alphanumeric Validation
runBench('CNPJ.isValid() - Alphanumeric (Quick validation)', () => {
  CNPJ.isValid(validAlphanumeric)
})

// 3. CNPJ.create() - Numeric Value Object Creation
runBench('CNPJ.create() - Numeric (VO Instantiation)', () => {
  CNPJ.create(validNumeric)
})

// 4. CNPJ.create() - Alphanumeric Value Object Creation
runBench('CNPJ.create() - Alphanumeric (VO Instantiation)', () => {
  CNPJ.create(validAlphanumeric)
})

// 5. Zod Schema parse() + VO Transformation
const schema = z.object({
  cnpj: cnpjTransformSchema()
})
runBench('Zod Schema parsing + VO Transformation', () => {
  schema.parse({ cnpj: validNumeric })
})

console.log('\n✅ Benchmark complete.')
