/**
 * @fileoverview In-process integration tests for the cnpj-vo CLI commands.
 */
import fs from 'fs'
import path from 'path'
import { makeTmp, runCli } from './helpers'

const DEST = 'src/domain/cnpj'
const exists = (cwd: string, rel: string) => fs.existsSync(path.join(cwd, DEST, rel))
const read = (cwd: string, rel: string) => fs.readFileSync(path.join(cwd, DEST, rel), 'utf8')

describe('cnpj-vo CLI', () => {
  describe('general', () => {
    it('prints help and version', async () => {
      const cwd = makeTmp()
      expect((await runCli(cwd, ['--help'])).out).toContain('Usage:')
      expect((await runCli(cwd, ['-h'])).code).toBe(0)
      expect((await runCli(cwd, ['--version'])).out).toMatch(/^cnpj-vo \d+\.\d+\.\d+/)
      const none = await runCli(cwd, [])
      expect(none.code).toBe(0)
      expect(none.out).toContain('Usage:')
    })

    it('fails on unknown command/option/module and missing option values', async () => {
      const cwd = makeTmp()
      expect((await runCli(cwd, ['nope'])).err).toContain('Unknown command')
      expect((await runCli(cwd, ['nope'])).code).toBe(1)
      expect((await runCli(cwd, ['add', 'x', '--wat'])).err).toContain('Unknown option')
      expect((await runCli(cwd, ['add', 'zzz'])).err).toContain('Unknown module')
      expect((await runCli(cwd, ['add', 'utils', '--dir'])).err).toContain('--dir requires')
      expect((await runCli(cwd, ['add', 'utils', '--lang'])).err).toContain('--lang requires')
      const bad = await runCli(cwd, ['bogus', 'extra'])
      expect(bad.code).toBe(1)
    })

    it('reports unexpected (non-CliError) failures', async () => {
      const cwd = makeTmp()
      const blocker = path.join(cwd, 'src')
      fs.writeFileSync(blocker, 'a file where a directory should be')
      const r = await runCli(cwd, ['add', 'utils'])
      expect(r.code).toBe(1)
      expect(r.err).toContain('Unexpected error')
    })

    it('respects --quiet and --lang / env language', async () => {
      const cwd = makeTmp()
      const quiet = await runCli(cwd, ['add', 'utils', '-q'])
      expect(quiet.out).toBe('')
      expect(exists(cwd, 'constants.ts')).toBe(true)
      expect((await runCli(cwd, ['list', '--lang', 'pt'])).out).toContain('Módulos disponíveis')
      expect((await runCli(cwd, ['list'], { env: { LANG: 'pt_BR.UTF-8' } })).out).toContain('Módulos disponíveis')
    })

    it('uses colors only when enabled', async () => {
      const cwd = makeTmp()
      expect((await runCli(cwd, ['list'], { color: true })).out).toContain('\x1b[')
      expect((await runCli(cwd, ['list'])).out).not.toContain('\x1b[')
    })
  })

  describe('list', () => {
    it('shows modules with requirements and optional flags', async () => {
      const { out } = await runCli(makeTmp(), ['list'])
      expect(out).toContain('utils')
      expect(out).toContain('requires: core')
      expect(out).toContain('optional')
    })
  })

  describe('add', () => {
    it('copies a module with its dependencies and generates the barrel', async () => {
      const cwd = makeTmp()
      const r = await runCli(cwd, ['add', 'core'])
      expect(r.code).toBe(0)
      expect(exists(cwd, 'utils/normalize.ts')).toBe(true)
      expect(exists(cwd, 'factory/createCNPJ.ts')).toBe(true)
      expect(exists(cwd, 'schemas.ts')).toBe(false)
      expect(exists(cwd, 'AGENTS.md')).toBe(false)
      expect(read(cwd, 'index.ts')).toContain('./factory')
      expect(read(cwd, 'index.ts')).not.toContain('schemas')
    })

    it('supports --dir, all and docs', async () => {
      const cwd = makeTmp()
      await runCli(cwd, ['add', 'all', 'docs', '--dir', 'lib/c'])
      expect(fs.existsSync(path.join(cwd, 'lib/c/schemas.ts'))).toBe(true)
      expect(fs.existsSync(path.join(cwd, 'lib/c/AGENTS.md'))).toBe(true)
    })

    it('uses a tsconfig alias in the barrel example', async () => {
      const cwd = makeTmp()
      fs.writeFileSync(
        path.join(cwd, 'tsconfig.json'),
        JSON.stringify({ compilerOptions: { paths: { '@/*': ['./src/*'] } } })
      )
      await runCli(cwd, ['add', 'utils'])
      expect(read(cwd, 'index.ts')).toContain('from "@/domain/cnpj"')
    })

    it('does not write anything with --dry-run or --diff', async () => {
      const cwd = makeTmp()
      const dry = await runCli(cwd, ['add', 'core', '--dry-run'])
      expect(dry.out).toContain('Dry run')
      expect(dry.out).toContain('Nothing was changed')
      expect(fs.existsSync(path.join(cwd, 'src'))).toBe(false)
      const diff = await runCli(cwd, ['add', 'core', '--diff'])
      expect(diff.out).toContain('Diff:')
      expect(fs.existsSync(path.join(cwd, 'src'))).toBe(false)
    })

    it('keeps locally modified files, shows diffs and leaves unchanged files alone', async () => {
      const cwd = makeTmp()
      await runCli(cwd, ['add', 'utils'])
      fs.appendFileSync(path.join(cwd, DEST, 'utils/format.ts'), '// mine\n')
      const again = await runCli(cwd, ['add', 'utils'])
      expect(again.out).toContain('modified locally, kept')
      expect(again.out).toContain('(unchanged)')
      expect(read(cwd, 'utils/format.ts')).toContain('// mine')
      const diff = await runCli(cwd, ['add', 'utils', '--diff'])
      expect(diff.out).toContain('-// mine')
    })

    it.each([['add', 'utils', '--force'], ['update']])('shows with --diff what "%s" would overwrite', async (...args) => {
      const cwd = makeTmp()
      await runCli(cwd, ['add', 'utils'])
      fs.appendFileSync(path.join(cwd, DEST, 'utils/format.ts'), '// mine\n')
      const diff = await runCli(cwd, [...args, '--diff'])
      expect(diff.code).toBe(0)
      expect(diff.out).toContain('-// mine')
      expect(read(cwd, 'utils/format.ts')).toContain('// mine')
    })

    it('overwrites modified files with --force --yes', async () => {
      const cwd = makeTmp()
      await runCli(cwd, ['add', 'utils'])
      fs.appendFileSync(path.join(cwd, DEST, 'utils/format.ts'), '// mine\n')
      const r = await runCli(cwd, ['add', 'utils', '--force', '--yes'])
      expect(r.out).toContain('(overwritten)')
      expect(read(cwd, 'utils/format.ts')).not.toContain('// mine')
    })

    it('asks for confirmation with --force in a terminal', async () => {
      const cwd = makeTmp()
      await runCli(cwd, ['add', 'utils'])
      fs.appendFileSync(path.join(cwd, DEST, 'utils/format.ts'), '// mine\n')

      const no = await runCli(cwd, ['add', 'utils', '--force'], { isTTY: true, answers: ['n'] })
      expect(no.code).toBe(1)
      expect(no.err).toContain('Aborted')
      expect(read(cwd, 'utils/format.ts')).toContain('// mine')

      const yes = await runCli(cwd, ['add', 'utils', '--force'], { isTTY: true, answers: ['y'] })
      expect(yes.code).toBe(0)
      expect(read(cwd, 'utils/format.ts')).not.toContain('// mine')

      const sim = await runCli(cwd, ['add', 'utils', '--force', '--lang', 'pt'], { isTTY: true })
      expect(sim.code).toBe(0)
    })

    it('regenerates a generated barrel but keeps a customized one', async () => {
      const cwd = makeTmp()
      await runCli(cwd, ['add', 'utils'])
      await runCli(cwd, ['add', 'core'])
      expect(read(cwd, 'index.ts')).toContain('./factory')

      fs.writeFileSync(path.join(cwd, DEST, 'index.ts'), '// custom\n')
      const r = await runCli(cwd, ['add', 'zod'])
      expect(r.out).toContain('customized, kept')
      expect(read(cwd, 'index.ts')).toBe('// custom\n')

      await runCli(cwd, ['add', 'zod', '--force', '--yes'])
      expect(read(cwd, 'index.ts')).toContain('cnpjTransformSchema')
    })

    it('hints missing npm packages with the right package manager, and stays quiet when installed', async () => {
      const cwd = makeTmp()
      fs.writeFileSync(path.join(cwd, 'pnpm-lock.yaml'), '')
      expect((await runCli(cwd, ['add', 'zod'])).out).toContain('pnpm add zod')
      fs.writeFileSync(path.join(cwd, 'package.json'), JSON.stringify({ dependencies: { zod: '^3' } }))
      expect((await runCli(cwd, ['add', 'zod'])).out).not.toContain('Install required packages')
    })

    it('without modules: prints usage when not interactive, picker in a terminal', async () => {
      const cwd = makeTmp()
      const plain = await runCli(cwd, ['add'])
      expect(plain.code).toBe(1)
      expect(plain.out).toContain('Usage:')

      const picked = await runCli(cwd, ['add'], { isTTY: true, answers: ['1, core'] })
      expect(picked.code).toBe(0)
      expect(exists(cwd, 'factory/index.ts')).toBe(true)

      const empty = await runCli(cwd, ['add'], { isTTY: true, answers: [''] })
      expect(empty.err).toContain('No module selected')

      const unknownNumber = await runCli(cwd, ['add'], { isTTY: true, answers: ['99'] })
      expect(unknownNumber.err).toContain('Unknown module "99"')
    })
  })

  describe('status', () => {
    it('reports nothing installed', async () => {
      const r = await runCli(makeTmp(), ['status'])
      expect(r.out).toContain('No cnpj-vo modules installed')
      expect(r.code).toBe(0)
    })

    it('reports clean, modified, missing and partial states; --check sets the exit code', async () => {
      const cwd = makeTmp()
      await runCli(cwd, ['add', 'core'])
      const clean = await runCli(cwd, ['status', '--check'])
      expect(clean.out).toContain('All installed files match')
      expect(clean.code).toBe(0)

      fs.appendFileSync(path.join(cwd, DEST, 'types.ts'), '// mine\n')
      fs.rmSync(path.join(cwd, DEST, 'factory/isCNPJ.ts'))
      const dirty = await runCli(cwd, ['status', '--check'])
      expect(dirty.out).toContain('types.ts (modified)')
      expect(dirty.out).toContain('factory/isCNPJ.ts (missing)')
      expect(dirty.out).toContain('partial')
      expect(dirty.code).toBe(1)
      expect((await runCli(cwd, ['status'])).code).toBe(0)
    })
  })

  describe('update', () => {
    it('fails when nothing is installed', async () => {
      const r = await runCli(makeTmp(), ['update'])
      expect(r.code).toBe(1)
      expect(r.err).toContain('No installed modules')
    })

    it('re-syncs installed modules, restores missing files and keeps a custom barrel', async () => {
      const cwd = makeTmp()
      await runCli(cwd, ['add', 'core'])
      fs.appendFileSync(path.join(cwd, DEST, 'types.ts'), '// mine\n')
      fs.writeFileSync(path.join(cwd, DEST, 'index.ts'), '// custom\n')
      const r = await runCli(cwd, ['update', '--yes'])
      expect(r.code).toBe(0)
      expect(read(cwd, 'types.ts')).not.toContain('// mine')
      expect(read(cwd, 'index.ts')).toBe('// custom\n')
      expect((await runCli(cwd, ['update', 'utils', '--yes'])).code).toBe(0)
    })
  })
})
