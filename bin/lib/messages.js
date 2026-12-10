/**
 * @fileoverview i18n messages (en, pt-BR) and translator factory for the cnpj-vo CLI.
 */

const MESSAGES = {
  en: {
    usage: `
Usage:
  npx cnpj-vo add [module...] [options]   Copy modules into your project
  npx cnpj-vo update [module...]          Re-sync installed modules with the package
  npx cnpj-vo status [--check]            Show installed modules and local changes
  npx cnpj-vo list                        List available modules

Modules: {modules}, all (all except optional ones)

Options:
  --dir <path>   Destination (default: {dir})
  --force        Overwrite files that differ from the package (asks to confirm in a terminal)
  --yes, -y      Skip the --force confirmation
  --dry-run      Show what would happen without touching the disk
  --diff         Like --dry-run, plus a diff for locally modified files
  --check        With "status": exit with code 1 when installed files diverge
  --quiet, -q    Only print errors
  --lang <en|pt> Output language (default: from LANG)
  --help, -h     Show this help
  --version, -v  Show the version
`,
    'list.header': 'Available modules:',
    'list.requires': 'requires: {deps}',
    'list.optional': 'optional',
    'mod.utils': 'String utilities: format, isFormatted, maskInput, normalize (+ constants)',
    'mod.core': 'Value Object: types and factories (create, fromUnknown, empty, is, isValid)',
    'mod.zod': 'Zod schema: cnpjTransformSchema',
    'mod.docs': 'AGENTS.md usage guidelines for AI agents',
    adding: 'Adding [{modules}] to {dir}',
    'tag.dry': '[dry-run] ',
    'tag.diff': '[diff] ',
    'file.unchanged': '(unchanged)',
    'file.kept': '(modified locally, kept; use --force to overwrite)',
    'file.overwritten': '(overwritten)',
    'index.generated': 'index.ts (generated)',
    'index.kept': 'index.ts (customized, kept; use --force to regenerate)',
    'confirm.header': 'These files differ from the package and will be overwritten:',
    'confirm.prompt': 'Overwrite them? (y/N) ',
    aborted: 'Aborted. Nothing was written.',
    'summary.counts': '{written} written, {unchanged} unchanged, {kept} kept (modified locally)',
    'summary.done': 'Done: {summary}.',
    'summary.dry': 'Dry run: {summary}. Nothing was changed on disk.',
    'summary.diff': 'Diff: {summary}. Nothing was changed on disk.',
    'npm.hint': 'Install required packages: {cmd}',
    'diff.missing': '(install "diff" to see changes)',
    'select.header': 'Select modules to add:',
    'select.prompt': 'Numbers or names, comma-separated (e.g. 1,2): ',
    'select.empty': 'No module selected.',
    'status.header': 'Status of {dir}',
    'status.none': 'not installed',
    'status.installed': 'installed',
    'status.partial': 'partial (missing files)',
    'status.modified': 'modified',
    'status.missing': 'missing',
    'status.nothing': 'No cnpj-vo modules installed here.',
    'status.diverged': 'Installed files diverge from the package.',
    'status.clean': 'All installed files match the package.',
    'update.none': 'No installed modules found in {dir}. Use "add" first.',
    version: 'cnpj-vo {version}',
    'err.unknownModule': 'Unknown module "{name}". Run "npx cnpj-vo list".',
    'err.unknownOption': 'Unknown option: {name}',
    'err.dirRequired': '--dir requires a path',
    'err.langRequired': '--lang requires "en" or "pt"',
    'err.unknownCommand': 'Unknown command: {name}',
    'err.sourceMissing': 'Source not found: {path}',
    'err.unexpected': 'Unexpected error: {message}',
  },
  pt: {
    usage: `
Uso:
  npx cnpj-vo add [módulo...] [opções]    Copia módulos para o seu projeto
  npx cnpj-vo update [módulo...]          Ressincroniza os módulos instalados com o pacote
  npx cnpj-vo status [--check]            Mostra módulos instalados e alterações locais
  npx cnpj-vo list                        Lista os módulos disponíveis

Módulos: {modules}, all (todos, exceto os opcionais)

Opções:
  --dir <caminho> Destino (padrão: {dir})
  --force        Sobrescreve arquivos diferentes do pacote (pede confirmação no terminal)
  --yes, -y      Pula a confirmação do --force
  --dry-run      Mostra o que aconteceria sem alterar o disco
  --diff         Como --dry-run, e mostra o diff dos arquivos modificados localmente
  --check        Com "status": sai com código 1 se os arquivos instalados divergirem
  --quiet, -q    Imprime apenas erros
  --lang <en|pt> Idioma da saída (padrão: conforme LANG)
  --help, -h     Mostra esta ajuda
  --version, -v  Mostra a versão
`,
    'list.header': 'Módulos disponíveis:',
    'list.requires': 'requer: {deps}',
    'list.optional': 'opcional',
    'mod.utils': 'Utilitários de string: format, isFormatted, maskInput, normalize (+ constantes)',
    'mod.core': 'Value Object: tipos e factories (create, fromUnknown, empty, is, isValid)',
    'mod.zod': 'Schema Zod: cnpjTransformSchema',
    'mod.docs': 'Guia AGENTS.md de uso para agentes de IA',
    adding: 'Adicionando [{modules}] em {dir}',
    'tag.dry': '[dry-run] ',
    'tag.diff': '[diff] ',
    'file.unchanged': '(sem alterações)',
    'file.kept': '(modificado localmente, mantido; use --force para sobrescrever)',
    'file.overwritten': '(sobrescrito)',
    'index.generated': 'index.ts (gerado)',
    'index.kept': 'index.ts (personalizado, mantido; use --force para regenerar)',
    'confirm.header': 'Estes arquivos diferem do pacote e serão sobrescritos:',
    'confirm.prompt': 'Sobrescrever? (s/N) ',
    aborted: 'Abortado. Nada foi gravado.',
    'summary.counts': '{written} gravados, {unchanged} sem alterações, {kept} mantidos (modificados localmente)',
    'summary.done': 'Concluído: {summary}.',
    'summary.dry': 'Simulação: {summary}. Nada foi alterado no disco.',
    'summary.diff': 'Diff: {summary}. Nada foi alterado no disco.',
    'npm.hint': 'Instale os pacotes necessários: {cmd}',
    'diff.missing': '(instale o "diff" para ver as alterações)',
    'select.header': 'Selecione os módulos a adicionar:',
    'select.prompt': 'Números ou nomes, separados por vírgula (ex.: 1,2): ',
    'select.empty': 'Nenhum módulo selecionado.',
    'status.header': 'Status de {dir}',
    'status.none': 'não instalado',
    'status.installed': 'instalado',
    'status.partial': 'parcial (arquivos faltando)',
    'status.modified': 'modificado',
    'status.missing': 'ausente',
    'status.nothing': 'Nenhum módulo do cnpj-vo instalado aqui.',
    'status.diverged': 'Os arquivos instalados divergem do pacote.',
    'status.clean': 'Todos os arquivos instalados coincidem com o pacote.',
    'update.none': 'Nenhum módulo instalado em {dir}. Use "add" primeiro.',
    version: 'cnpj-vo {version}',
    'err.unknownModule': 'Módulo desconhecido "{name}". Execute "npx cnpj-vo list".',
    'err.unknownOption': 'Opção desconhecida: {name}',
    'err.dirRequired': '--dir exige um caminho',
    'err.langRequired': '--lang exige "en" ou "pt"',
    'err.unknownCommand': 'Comando desconhecido: {name}',
    'err.sourceMissing': 'Origem não encontrada: {path}',
    'err.unexpected': 'Erro inesperado: {message}',
  },
}

/** Picks "en" or "pt" from an explicit value or the environment. */
function detectLang(explicit, env) {
  if (explicit) return explicit === 'pt' ? 'pt' : 'en'
  const raw = env.CNPJ_VO_LANG || env.LC_ALL || env.LC_MESSAGES || env.LANG || ''
  return /^pt/i.test(raw) ? 'pt' : 'en'
}

/** Returns t(key, vars) bound to a language; unknown keys return the key. */
function createTranslator(lang) {
  const dict = MESSAGES[lang] || MESSAGES.en
  return (key, vars = {}) =>
    (dict[key] ?? MESSAGES.en[key] ?? key).replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? ''))
}

module.exports = { MESSAGES, detectLang, createTranslator }
