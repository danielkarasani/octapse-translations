# Contributing

Thank you for helping. Every change is a pull request that a second person reviews before it reaches the app.

## Fix a text
1. Open the file under `locales/<language>/` on GitHub and press the pencil icon.
2. Change only the text on the right of the key. Keep every `{placeholder}` (see `STYLE.md`).
3. Describe what was wrong in the pull request: "too literal", "wrong term", "typo".

Not sure of the fix? Open an issue with the template **Translation error** instead.

## Add a language
1. Open an issue with the template **New language**, so that two people do not start the same one.
2. Copy `source/en/` to `locales/<code>/` and translate the texts. A partial translation is fine: missing keys show in English.
3. Add `glossary/<code>.md` from `glossary/TEMPLATE.md`, and a row to the status table in `README.md`.

## Review a change
- Placeholders, plural keys and the key names are unchanged.
- Terms follow `glossary/<language>.md`; a new term is added there in the same pull request.
- The text reads naturally to a native speaker and fits a phone screen.

## Rules
- Translate from the English source, not from another translation, and never paste machine output unchecked.
- Do not edit `source/en/`: report a wrong English text as an issue.
- Be kind in reviews. Disagreements about a term are settled in its glossary file.

## Licence
Everything in this repository is under the MIT licence (`LICENSE`). By opening a pull request you agree that your contribution is shared under it, so that it can ship in the app.
