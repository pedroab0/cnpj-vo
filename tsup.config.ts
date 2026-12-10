import { defineConfig } from 'tsup'

export default defineConfig({
  entry: {
    index: 'cnpj/index.ts',
    utils: 'cnpj/utils/index.ts',
    zod: 'cnpj/schemas.ts',
  },
  format: ['cjs', 'esm'],
  dts: true,
  clean: true,
  sourcemap: true,
  target: 'es2022',
  outDir: 'dist',
  outExtension({ format }) {
    return {
      js: format === 'cjs' ? '.cjs' : '.mjs',
    }
  },
})
