# UND UI agent plugin

Skills that teach coding agents to build with UND UI through the `und` command
(`@und-ui/cli`). The same skills serve Claude Code (`.claude-plugin/`) and Codex
(`.codex-plugin/`). They carry no component API and name no version: `und docs` answers those
from the installed package, so the skills never go stale.

| Skill               | Use                                                                              |
| ------------------- | -------------------------------------------------------------------------------- |
| `und-ui`            | The workflow: set up, start from a template, read docs, import only what is used |
| `und-ui-components` | Which component fits a need, and how to look it up                               |
| `und-ui-theming`    | Built-in themes, modes, a brand theme from a colour, tokens in custom CSS        |
| `und-ui-templates`  | Page templates: list, copy, adapt                                                |

## Install

Claude Code:

```sh
/plugin marketplace add mayank-urnextdoor/und-ui
/plugin install und-ui@und-ui
```

or from a shell: `claude plugin marketplace add mayank-urnextdoor/und-ui`, then
`claude plugin install und-ui@und-ui`.

Codex: add `mayank-urnextdoor/und-ui` as a marketplace (it reads `.agents/plugins/marketplace.json`)
and enable `und-ui@und-ui`.

Other agents: the repository's [`AGENTS.md`](../../AGENTS.md) holds the same guidance, and
`und init` writes a project block into your app's `AGENTS.md`.

The plugin's structure follows the Astryx agent plugin (MIT, (c) Meta Platforms, Inc.); see
[THIRD_PARTY_NOTICES.md](../../THIRD_PARTY_NOTICES.md).
