# Governance

## Model

UND UI starts with a single maintainer (Mayank) acting as project lead, and is intended to move to a group of maintainers as contributors join. The lead keeps a tie-breaking vote until there are at least three active maintainers; after that, decisions are made by the maintainers as a group.

## Decision making

- **Lazy consensus.** Most changes are decided in pull requests. If no maintainer objects within a reasonable time (normally 72 hours for non-trivial changes), the change can land.
- **RFCs.** New components, breaking changes and new platform targets need an RFC (motivation, prior art, API, anatomy, accessibility plan, keyboard table, i18n, native mapping, test plan, alternatives). An RFC enters a 7-day final comment period before it is accepted or rejected.
- **Architecture decision records.** Significant technical decisions are recorded in [docs/adr](docs/adr/README.md). Superseding a decision needs a new ADR.
- **Decision log.** Accepted RFCs and ADRs are the decision log. Release notes link to them.

## Becoming a maintainer

Contributors who have made sustained, high-quality contributions (code, reviews, accessibility testing, documentation or native platform work) over several months can be nominated by any maintainer. Nominations are accepted by lazy consensus of the existing maintainers. Maintainers who are inactive for six months may be moved to emeritus status.

## Licensing

Everything in UND UI is MIT licensed and lives in this one public repository. There is no open-core split, paid tier or private component package.

## Code of conduct

All participants follow the [Code of Conduct](CODE_OF_CONDUCT.md).
