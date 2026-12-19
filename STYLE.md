# Translation style

These rules hold for every language. A language's own rules (form of address, quotation marks) are in `glossary/<language>.md`.

## Keep these exactly as they are
- **Placeholders** in braces: `{count}`, `{name}`, `{done} of {total}`. Never translate, rename or remove them; you may move them within the sentence.
- **The brand name** `Octapse` and its claim stay English in every language.
- **Keys** (the left-hand side, `notes.count`). Only the text on the right is translated.
- **Markdown syntax** the text shows to the user: `[[link]]`, `#tag`, `@due(2026-12-24)`, `- [ ]`. These are what the user types.
- **File names the app writes**, such as `Inbox.md`: the file in the vault keeps its English name in every language, so the text that names it does too.
- **Keyboard keys** such as `Ctrl`, `Shift`, `Enter`, unless the language's keyboards label them differently.

## Plurals
A text that depends on a number has one key per plural form: `notes.count.one`, `notes.count.other`. Languages with more forms add the ones their rules need (`.zero`, `.two`, `.few`, `.many`), following the Unicode CLDR plural rules. Keep the plain key (`notes.count`) as the fallback. A `.one` text may use the plain key's placeholders: where a language's `one` covers more than the number 1 (21 in Russian, 0 in French), write "{count} …" instead of "1 …".

## Tone
- Short, plain and calm. Say what happens, not how clever it is. No exclamation marks.
- Address the user the way the language's own good software does (see the glossary file).
- Buttons are verbs: "Save", "Move to folder", not "OK".
- Error texts say what happened and what to do next, without blame.

## Length
Many texts sit on small phone screens. Keep a translation about as long as the English one; where a language runs longer, prefer the shorter wording over the literal one.

## Numbers and dates
Do not write dates, times or numbers into a text by hand: the app formats them for the language itself.
