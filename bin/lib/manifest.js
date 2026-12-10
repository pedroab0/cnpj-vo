/**
 * @fileoverview Module manifest for the cnpj-vo CLI.
 * Declares which source files (relative to `cnpj/`) belong to each installable
 * module, their inter-module dependencies and required npm packages.
 * A test guarantees that this manifest covers every file in `cnpj/`.
 */

/**
 * @typedef {Object} ModuleDef
 * @property {string[]} files Paths relative to `cnpj/` (files or directories).
 * @property {string[]} requires Other modules that must be installed with it.
 * @property {string[]} npm npm packages the module needs at runtime.
 * @property {boolean} [optional] When true, `all` does not include it.
 */

/** @type {Record<string, ModuleDef>} */
const MODULES = {
  utils: { files: ['constants.ts', 'utils'], requires: [], npm: [] },
  core: { files: ['types.ts', 'factory'], requires: ['utils'], npm: [] },
  zod: { files: ['schemas.ts'], requires: ['core'], npm: ['zod'] },
  docs: { files: ['AGENTS.md'], requires: [], npm: [], optional: true },
}

/** Files that are intentionally not installable (barrel is generated). */
const GENERATED_FILES = ['index.ts']

module.exports = { MODULES, GENERATED_FILES }
