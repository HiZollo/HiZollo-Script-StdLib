const fs = require('node:fs');
const path = require('node:path');

const BUILD_DIR = path.join(__dirname, 'build');

/**
  * Parse preamble directives (`// #noimport`, `// #require "..."`) and
  * `__hzs_export("std.<Name>")` from a built module file.
  */
function parseModuleFile(filePath) {
  const content = fs.readFileSync(filePath, 'utf8');
  const fallbackName = path.basename(filePath, '.js');

  let noImport = false;
  const requires = [];

  for (const line of content.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed.startsWith('//')) break;

    if (trimmed === '// #noimport') {
      noImport = true;
      continue;
    }

    const reqMatch = trimmed.match(/^\/\/\s*#require\s+"([^"]+)"$/);
    if (reqMatch) {
      requires.push(reqMatch[1]);
    }
  }

  const exportMatch = content.match(/__hzs_export\("std\.([^"]+)"/);
  const name = exportMatch ? exportMatch[1] : fallbackName;

  return {
    name,
    path: filePath,
    noImport,
    requires,
  };
}

/**
  * Load all built modules from `build/` once.
  */
function loadRegistry(buildDir = BUILD_DIR) {
  const registry = new Map();

  for (const entry of fs.readdirSync(buildDir, { withFileTypes: true })) {
    if (!entry.isFile() || !entry.name.endsWith('.js')) continue;
    const mod = parseModuleFile(path.join(buildDir, entry.name));
    registry.set(mod.name, mod);
  }

  return registry;
}

const registry = loadRegistry();

const availableModules = [...registry.values()]
  .filter(mod => !mod.noImport)
  .map(mod => mod.name);

/**
  * Build an `includes` PathMap fragment for `@hizollo/hzscript` Compiler.
  *
  * - If `names` is omitted, includes all public (non-`#noimport`) modules.
  * - Transitive `// #require` dependencies are resolved from preambles.
  * - Does not include `core`; the host bot provides its own `core`.
  *
  * @param {string[]} [names]
  * @returns {Record<string, string>}
  */
function useStdlib(names = availableModules) {
  const includes = {};
  const visited = new Set();

  function resolve(name) {
    if (visited.has(name)) return;
    const mod = registry.get(name);
    if (!mod) {
      throw new Error(`Unknown stdlib module: "${name}"`);
    }

    visited.add(name);
    for (const dep of mod.requires) {
      resolve(dep);
    }
    includes[mod.name] = mod.path;
  }

  for (const name of names) {
    const mod = registry.get(name);
    if (!mod) {
      throw new Error(`Unknown stdlib module: "${name}"`);
    }
    if (mod.noImport) {
      throw new Error(`Cannot directly select #noimport module: "${name}"`);
    }
    resolve(name);
  }

  return includes;
}

module.exports = {
  useStdlib,
  availableModules,
};
