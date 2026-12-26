# Octapse translations

Octapse is a local-first notes and planning app for Android and Linux. Its interface texts are written in English. This repository holds their translations, so that anyone can correct, improve or add a language.

Found a wrong, awkward or unclear translation? Open an issue (**Translation error**) or change the file and open a pull request. No programming knowledge is needed.

## Layout

| Path | What it holds |
|---|---|
| `source/en/` | The English source texts, one JSON file per area of the app (`files.json`, `tasks.json`, …) and one per module (`modules/calendar.json`, …). Exported from the app; never edit them here, they are overwritten on the next export. |
| `locales/<language>/` | One translation per language, with the same files and the same keys as `source/en/`. `<language>` is a BCP 47 code: `de`, `it`, `pt-BR`. |
| `glossary/` | How the app's terms are translated in each language. Read it before translating. |
| `tools/` | `check.mjs <language>` checks a translation (unknown keys, broken JSON, changed placeholders, plural forms) and prints its coverage; `check.mjs --complete <language>` also reports every missing key and every CLDR plural form the language needs. Run with Node, no installation. |
| `STYLE.md` | Rules for every language: placeholders, plurals, tone, what stays English. |
| `CONTRIBUTING.md` | How to fix a text, add a language and review a change. |

## How texts reach the app

1. The English texts of the app and its modules are exported to `source/en/`, with a tool of the app's own repository.
2. Translators change `locales/<language>/`, by pull request.
3. Each app release imports the reviewed translations. A key that a language lacks shows in English.

## Status

| Language | Code | State |
|---|---|---|
| English (US) | `en` | source |
| English (UK) | `en-GB` | first draft (AI), needs review by native speakers |
| German | `de` | first draft (AI), needs review by native speakers |
| Italian | `it` | first draft (AI), needs review by native speakers |
| Chinese (Simplified) | `zh-Hans` | first draft (AI), needs review by native speakers |
| Albanian | `sq` | first draft (AI), needs review by native speakers |
| Japanese | `ja` | first draft (AI), needs review by native speakers |
| Portuguese (Brazil) | `pt-BR` | first draft (AI), needs review by native speakers |
| Spanish | `es` | first draft (AI), needs review by native speakers |
| French | `fr` | first draft (AI), needs review by native speakers |
| Turkish | `tr` | first draft (AI), needs review by native speakers |
| Czech | `cs` | first draft (AI), needs review by native speakers |
| Polish | `pl` | first draft (AI), needs review by native speakers |
| South Tyrolean | `bar-IT` | first draft (AI), needs review by native speakers |
| Serbian (Cyrillic) | `sr` | first draft (AI), needs review by native speakers |
| Ukrainian | `uk` | first draft (AI), needs review by native speakers |
| Swiss German | `gsw` | first draft (AI), needs review by native speakers |
| Croatian | `hr` | first draft (AI), needs review by native speakers |
| Bosnian | `bs` | first draft (AI), needs review by native speakers |
| Russian | `ru` | first draft (AI), needs review by native speakers |

Any other language is welcome: see "Add a language" in `CONTRIBUTING.md`.
