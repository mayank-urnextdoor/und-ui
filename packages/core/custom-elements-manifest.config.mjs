// Custom Elements Manifest: the public API contract of UND UI.
// Wrappers, docs tables and IDE data are generated from its output, so the
// manifest must be self-describing: the plugin below expands local union type
// aliases (`ButtonVariant`) into their literal text (`'solid' | 'soft' | ...`)
// and sorts modules so the output is deterministic.

/** @returns {import('@custom-elements-manifest/analyzer').Plugin} */
function expandTypeAliases() {
  /** @type {Map<string, string>} */
  const aliases = new Map();
  /** @param {{ text?: string } | undefined} type */
  const expand = (type) => {
    if (type?.text) {
      type.text = type.text
        .split('|')
        .map((part) => aliases.get(part.trim()) ?? part.trim())
        .join(' | ');
    }
  };
  return {
    name: 'und-expand-type-aliases',
    analyzePhase({ ts, node }) {
      if (ts.isTypeAliasDeclaration(node) && ts.isUnionTypeNode(node.type)) {
        // Multi-line unions start with a leading `|` (Prettier style): drop it.
        const text = node.type
          .getText()
          .replace(/\s+/g, ' ')
          .replace(/^\|\s*/, '');
        aliases.set(node.name.getText(), text);
      }
    },
    packageLinkPhase({ customElementsManifest }) {
      // Stable module order keeps the CEM drift check deterministic.
      customElementsManifest.modules.sort((a, b) => a.path.localeCompare(b.path));
      for (const mod of customElementsManifest.modules) {
        for (const declaration of mod.declarations ?? []) {
          for (const member of declaration.members ?? []) expand(member.type);
          for (const attribute of declaration.attributes ?? []) expand(attribute.type);
          for (const event of declaration.events ?? []) expand(event.type);
        }
      }
    },
  };
}

export default {
  globs: ['src/components/**/*.ts'],
  exclude: ['src/**/*.styles.ts'],
  outdir: '.',
  litelement: true,
  packagejson: false,
  plugins: [expandTypeAliases()],
};
