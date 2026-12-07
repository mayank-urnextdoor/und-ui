# @und-ui/fonts

Self-hosted fonts for **UND UI**, so pages never call the Google Fonts API at runtime (privacy under
GDPR and India's DPDP Act, and no third-party availability risk).

| Family                                                                          | Role                                                     | Subsets (one WOFF2 each)                                               |
| ------------------------------------------------------------------------------- | -------------------------------------------------------- | ---------------------------------------------------------------------- |
| Inter                                                                           | UI sans; `opsz` axis gives the Display cut automatically | latin, latin-ext, cyrillic, cyrillic-ext, greek, greek-ext, vietnamese |
| Noto Sans Devanagari                                                            | Default Indic face (Hindi, Marathi, Nepali, Sanskrit, …) | devanagari                                                             |
| Noto Sans Bengali, Gujarati, Gurmukhi, Kannada, Malayalam, Oriya, Tamil, Telugu | One family per Indic script                              | one per script                                                         |
| Noto Sans Arabic, Noto Sans Hebrew                                              | RTL scripts                                              | arabic, hebrew                                                         |
| Anek Latin, Anek Devanagari                                                     | Display face for the Kesar theme                         | latin, latin-ext, devanagari                                           |
| Geist Mono                                                                      | Code                                                     | latin, latin-ext, cyrillic                                             |

Every file is a **variable font** (one file covers weights 100 to 900; Anek keeps 500 to 700, enough for headings, to stay in budget) subset to
one script, with every OpenType layout feature kept so Indic conjuncts and matras shape correctly.
The Noto and Anek width axes are pinned to 100 to save bytes.

## Use

```css
/* Everything; each file downloads only when the page renders its script. */
@import '@und-ui/fonts';

/* Or only what you use. */
@import '@und-ui/fonts/inter.css';
@import '@und-ui/fonts/noto-sans-devanagari.css';
@import '@und-ui/fonts/geist-mono.css';
@import '@und-ui/fonts/indic.css'; /* all nine Indic Noto families */
```

The CSS references `../files/*.woff2`. Bundlers (Vite, webpack, Next.js, Parcel) copy and fingerprint
the files. Without a bundler, serve the package's `css/` and `files/` directories side by side.

Preload the Latin file only; every other file is fetched on demand through `unicode-range`. Hindi-first
apps can preload the Devanagari file too.

```html
<link rel="preload" href="/fonts/files/inter-latin.woff2" as="font" type="font/woff2" crossorigin />
```

### Theme fonts

Each UND UI theme that names its own typefaces has a file importing exactly those families, so a
page loads only the faces of the theme it uses (Latin and Latin Extended subsets, weights 400-700):

```css
@import '@und-ui/tokens/css/themes/stone.css';
@import '@und-ui/fonts/themes/stone.css'; /* Figtree, Montserrat, JetBrains Mono */
```

| Theme       | Families                                      |
| ----------- | --------------------------------------------- |
| `neutral`   | Figtree                                       |
| `stone`     | Figtree, Montserrat, JetBrains Mono           |
| `butter`    | Outfit, Sarina, JetBrains Mono                |
| `chocolate` | Albert Sans, Fraunces, JetBrains Mono         |
| `gothic`    | Fustat, Manufacturing Consent, JetBrains Mono |
| `matcha`    | DM Sans, Playwrite US Trad, JetBrains Mono    |
| `y2k`       | Poppins, Crimson Text, JetBrains Mono         |

The default theme (`neutral`) uses Figtree, whose `@font-face` rules and files already ship with
`@und-ui/tokens/css/base.css`; `themes/neutral.css` is only needed without the tokens CSS. Nabh uses
system fonts and needs no file. Static families (Poppins, Crimson
Text) ship one face per weight in one CSS file.

### Font stack

The `@und-ui/tokens` stacks already start with `"Inter", "Noto Sans Devanagari", …`. Put the
metric-matched fallbacks right after each web font so text set before the swap takes the same space
(no layout shift):

```css
font-family:
  Inter, 'Inter Fallback', 'Noto Sans Devanagari', 'Noto Sans Devanagari Fallback', system-ui,
  sans-serif;
```

### What the CSS does

- `font-display: swap` for text faces. `optional` for the display-only Anek faces, so headings never
  reflow late (design-language 2.4).
- `unicode-range` on every face, following the Google Fonts split. `₹` (U+20B9) is in the Inter
  `latin` file so Indian prices never pull in `latin-ext`.
- `size-adjust: 106%` on the Indic Noto faces, so Devanagari and the other Indic scripts look the same
  size as Inter at the same `font-size`. This is a starting value; tune it visually.
- Fallback faces (`Inter Fallback`, `Anek Latin Fallback`, `Noto Sans Devanagari Fallback`,
  `Geist Mono Fallback`) use `local()` Arial, Nirmala UI and Courier New with `size-adjust`,
  `ascent-override`, `descent-override` and `line-gap-override` computed from the real metrics (the
  Capsize and fontaine method).

## Size budget

`pnpm test` fails if a file goes over budget: 120 KB for the Inter `latin` file, 220 KB for every
other file (design-language 2.4), and 4 MB for the whole `files/` directory. Exact sizes and hashes
are in [`manifest.json`](./manifest.json).

## Provenance

Fonts come only from the [google/fonts](https://github.com/google/fonts) repository, pinned to one
commit in [`sources.json`](./sources.json), over HTTPS. Each upstream file is checked twice when it is
first recorded: its git blob SHA-1 must match what the GitHub API reports for that commit, and its
SHA-256 is then recorded in `sources.json`. Every later fetch must match that SHA-256. `manifest.json`
records the source URL, the source SHA-256 and the SHA-256 and size of every generated WOFF2.

Fonts are data: the scripts read them with fontTools and never execute anything downloaded.

## Rebuild

Needs Node 22 and Python 3.10+ with fontTools ([`scripts/requirements.txt`](./scripts/requirements.txt)).

```sh
python -m venv .venv && .venv/bin/pip install -r scripts/requirements.txt
node scripts/fetch.mjs                      # download to .cache/upstream and verify SHA-256
.venv/bin/python -I scripts/subset.py fonts # pin axes, subset, write files/, licenses/, manifest.json
node scripts/build-css.mjs                  # write css/ from manifest.json
pnpm test
```

To update a font, change the commit in `sources.json`, clear the `sha256` fields you are updating,
and run `node scripts/fetch.mjs --record`.

`scripts/fallback-metrics.json` holds the metrics of the local fallback fonts (four numbers each). It
was measured from the Windows copies of Arial, Nirmala UI and Courier New with
`python -I scripts/subset.py fallbacks C:\Windows\Fonts`. Those fonts are not redistributed.

## Licences

- Fonts: [SIL Open Font License 1.1](https://openfontlicense.org). Each family's unmodified `OFL.txt`
  is in `licenses/<family>/OFL.txt`. The subset files are Modified Versions under the OFL; they keep
  the original family names, which is allowed because none of these families declares a Reserved Font
  Name (check `OFL.txt` when adding a family).
- Scripts, CSS and documentation: MIT (`LICENSE`).
