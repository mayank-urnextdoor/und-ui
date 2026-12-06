/** @und-ui/cli as a library. The `und` binary is the main interface; see README.md. */

export type FrameworkId =
  'html' | 'php' | 'vite' | 'react' | 'next' | 'vue' | 'angular' | 'svelte' | 'solid';

export interface Framework {
  id: FrameworkId;
  label: string;
  packages: string[];
  imports: 'cdn' | 'core' | 'wrapper';
  wrapper?: string;
}

export interface Detection {
  framework: FrameworkId;
  evidence: string[];
  packageManager: 'npm' | 'pnpm' | 'yarn' | 'bun' | 'deno' | undefined;
  hasPackageJson: boolean;
  typescript: boolean;
  undPackages: Record<string, string>;
  srcDir: string | undefined;
}

export interface ComponentAttribute {
  name: string;
  property?: string;
  type: string;
  default?: string;
  description: string;
  reflects?: boolean;
}

export interface ComponentRecord {
  id: string;
  tag: string;
  className: string;
  name: string;
  summary: string;
  description: string;
  /** `@und-ui/core/<entry>.js`, `@und-ui/react/<entry>` and so on. */
  entry: string;
  parent?: string;
  family?: string[];
  cssFile?: string;
  cssClass?: string;
  attributes: ComponentAttribute[];
  properties: { name: string; type: string; description: string }[];
  events: { name: string; description: string; detail?: string; cancelable?: boolean }[];
  methods: { name: string; description: string }[];
  slots: { name: string; description: string }[];
  parts: { name: string; description: string }[];
  cssProperties: { name: string; description: string; default?: string }[];
  states?: string[];
  keyboard: { key: string; action: string }[];
  a11y?: { role?: string; name?: string; notes: string[] };
  apg?: string;
  status?: Record<string, string>;
  platforms?: Record<string, string>;
}

export interface Catalog {
  version: string;
  themes: { name: string; label: string; description: string; modes: string[] }[];
  components: ComponentRecord[];
}

export interface TemplateSource {
  kind: 'flag' | 'env' | 'package';
  dir: string;
}

export interface TemplateInfo {
  slug: string;
  title: string;
  description: string;
  category: string | undefined;
  components: string[];
  needs: string[] | undefined;
  files: string[];
}

export interface GenerateThemeInput {
  name: string;
  accent: string;
  neutral?: string;
  radius?: number;
  font?: string;
  headingFont?: string;
}

export interface GenerateThemeResult {
  name: string;
  css: string;
  warnings?: string[];
  accent?: { hex: string; adjusted?: boolean };
}

export type GenerateTheme = (
  input: GenerateThemeInput,
) => GenerateThemeResult | Promise<GenerateThemeResult>;

export interface Io {
  stdout: (s: string) => void;
  stderr: (s: string) => void;
}

/** Runs the CLI with `argv` (no node/script paths). Resolves to the exit code. */
export declare function run(
  argv: string[],
  options?: { cwd?: string; env?: Record<string, string | undefined>; io?: Io },
): Promise<number>;

export declare function loadCatalog(path?: string): Catalog;
export declare function findComponent(catalog: Catalog, query: string): ComponentRecord | undefined;
export declare function suggest(catalog: Catalog, query: string): string[];
export declare function normaliseName(query: string): string;
export declare function withFamily(catalog: Catalog, component: ComponentRecord): ComponentRecord[];
export declare function cliVersion(): string;
export declare const DEFAULT_THEME: string;

export declare function detectProject(cwd: string): Detection;
export declare function installCommand(
  pm: Detection['packageManager'],
  packages: string[],
): string[];
export declare function componentImports(
  framework: FrameworkId,
  components: Pick<
    ComponentRecord,
    'tag' | 'className' | 'entry' | 'parent' | 'family' | 'cssFile'
  >[],
): string[];
export declare const FRAMEWORKS: Record<FrameworkId, Framework>;
export declare const FRAMEWORK_IDS: FrameworkId[];

export declare function componentMarkdown(
  component: ComponentRecord,
  options: { version: string; imports?: string[]; heading?: string },
): string;

export declare function templateSource(options: {
  cwd: string;
  from?: string;
  env?: Record<string, string | undefined>;
}): TemplateSource | undefined;
export declare function listTemplates(source: TemplateSource): TemplateInfo[];
export declare function getTemplate(source: TemplateSource, slug: string): TemplateInfo;
export declare function copyTemplate(
  source: TemplateSource,
  template: TemplateInfo,
  targetDir: string,
  options?: { force?: boolean; dryRun?: boolean },
): string[];
export declare function describeTemplate(
  html: string,
  slug: string,
): {
  title: string;
  description: string;
  category: string | undefined;
  components: string[];
  needs: string[] | undefined;
};

export declare function loadGenerator(
  cwd: string,
): Promise<{ generate: GenerateTheme; engine: 'tokens-generate' | 'cli-fallback' }>;
export declare function fallbackTheme(lib: unknown, input: GenerateThemeInput): GenerateThemeResult;
export declare function validateThemeInput(input: GenerateThemeInput): void;
export declare const NEUTRALS: string[];

export declare const EXIT: Readonly<{ OK: 0; FAIL: 1; USAGE: 2 }>;
export declare class UndCliError extends Error {
  constructor(
    code: string,
    message: string,
    extra?: { exit?: number; hint?: string; details?: Record<string, unknown> },
  );
  code: string;
  exit: number;
  hint: string | undefined;
  details: Record<string, unknown> | undefined;
}
