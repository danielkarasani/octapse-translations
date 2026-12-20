# Glossary: Bosnian (`bs`)

Machine-drafted (AI), review by native speakers welcome.

## Conventions
- Script: Latin. Standard Bosnian, ijekavian ("bilješka", "sedmica", "hiljada", "historija", "datoteka", "tačka", "tastatura", "sistem", "uređaj"). Bosnian forms are chosen where they differ from Croatian and Serbian; "datoteka" is used, not "fajl".
- Form of address: informal "ti", as current Bosnian apps do. Buttons and menu items use the imperative singular or a noun ("Sačuvaj", "Premjesti u folder", "Nova bilješka"). Sentences that address the user use the singular imperative ("Odaberi bilješku", "Pokušaj ponovo"). Never "Vi/vaš"; "tvoj/tvoje" in lower case.
- Avoid gendered past tense that addresses the user ("otvorio si", "otvorila si") where a noun, passive or imperative works. Statements about the app may use the masculine as usual.
- Quotation marks: „…“ (the English “…” around names and titles become „…“). English possessives lose their apostrophe.
- Sentence case everywhere: buttons, menu items, titles and labels start with a capital and have no other capitals except proper names (Octapse, Markdown, WebDAV, Nextcloud, Obsidian). Full sentences end with a full stop; labels, buttons and titles have none. No exclamation marks.
- Punctuation: ellipsis "…" stays the single character; the list separator " · " and the dash "—" stay as in the source. Percent is written with a space: "{n} %".
- Plurals: Bosnian has the CLDR forms `one` (1, 21, 31…, not 11), `few` (2–4, 22–24…, not 12–14) and `other` (0, 5–20, 25–30…; this is the plain key). Every plural group keeps the source keys and adds `.few` after them, e.g. "1 bilješka", "{count} bilješke", "{count} bilješki". `.many` is not used. Where the source `.one` text has a literal "1" it stays literal. Where the sentence can be built so that the count stands after a colon ("Izvezeno bilješki: {count}") the forms may be identical or differ only in the noun.
- Counting with "{count}" before a noun: nominative plural for 2–4 ("{count} bilješke"), genitive plural for 0 and 5+ ("{count} bilješki", "{count} datoteka", "{count} zadataka").
- Keyboard keys: Bosnian keyboards use the English labels, so they stay as in the source: `Ctrl`, `Shift`, `Alt`, `Enter`, `Escape`, `Tab`, `Backspace`, `Delete`, `F11`. Shortcuts stay as written (`Ctrl+O`).
- Weekday short forms: Pon, Uto, Sri, Čet, Pet, Sub, Ned. "Week" is "sedmica" (not "tjedan", not "nedjelja").
- Markdown the user types stays as it is: `[[link]]`, `#tag`, `@due(…)`, `- [ ]` and file names such as `Inbox.md` are never translated. Folder names the app creates (`Octapse practice`, `Daily`) stay as written.
- Names of other apps and file formats stay as written (Obsidian, Logseq, Joplin, UpNote, Bear, Notion, Evernote, Apple Notes, Excalidraw, Typst, PDF, HEIC, Zip, KaTeX, LaTeX).
- Vault term: "spremište" (neuter, "u spremištu"). The folder that holds the notes. Not "trezor": nothing is encrypted.
- Folder: "folder", not "mapa" (that is the Mind map and the Graph picture). File: "datoteka". Attachments: "prilozi".

## Terms
| English | Bosanski | Note |
|---|---|---|
| Vault | Spremište | Neuter, "u spremištu". Not "trezor". |
| Note | Bilješka | 1 bilješka, 2–4 bilješke, 5 bilješki. |
| Backlink | Povratna veza | Plural "povratne veze", genitive plural "povratnih veza". |
| Link | Veza | Plural "veze". The `[[link]]` syntax stays as typed. Verb "povezati". |
| Embed | Ugradnja | Noun; "ugrađena bilješka"; verb "ugraditi". |
| Tag | Oznaka | Genitive plural "oznaka". `#tag` stays as typed. |
| Mention | Spominjanje | Plural "spominjanja". |
| Task | Zadatak | Genitive plural "zadataka". |
| Due date | Rok | "Overdue" = "zakašnjelo". |
| Capture | Brzi unos | Verb "brzo unijeti". The text written is a "brza bilješka". |
| Inbox | Inbox | Kept in English, because the file is `Inbox.md`. Not "prijemno sanduče". |
| Daily note | Dnevna bilješka | Plural "dnevne bilješke". |
| Today | Danas | The view. "Today's note" = "Današnja bilješka". |
| Planner | Planer | |
| Reminder | Podsjetnik | Plural "podsjetnici". |
| Kanban board | Kanban ploča | |
| Eisenhower matrix | Eisenhowerova matrica | |
| Canvas | Platno | |
| Whiteboard | Bijela tabla | |
| Mind map | Mapa uma | |
| Graph | Graf | The picture of linked notes. |
| Ink | Rukopis | Handwriting and drawing. |
| Template | Šablon | Plural "šabloni". |
| Module | Modul | Plural "moduli". |
| Sync | Sinhronizacija | Verb and button: "Sinhronizuj". |
| Backup | Sigurnosna kopija | Plural "sigurnosne kopije"; short "kopija". Verb "napraviti kopiju". |
| Snapshot | Snimak | State of files saved before a large change. |
| Search | Pretraga | Verb "tražiti"; "Search" as a tab and field label = "Traži". |
| Command palette | Paleta naredbi | |
| Quick switcher | Brzo prebacivanje | Opening a note by typing part of its name. |
| Focus | Fokus | "Način fokusa" for the mode. |

## Further terms
| English | Bosanski | Note |
|---|---|---|
| Theme | Tema | A preset of it: "predložak teme". |
| Accent colour | Naglasna boja | |
| Pane | Panel | A side panel = "bočni panel". |
| Toolbar | Traka za alate / alatna traka | "Traka za oblikovanje" for the formatting toolbar. |
| Upcoming | Nadolazeće | |
| Pin / Unpin | Prikvači / Otkvači | |
| Split side by side / stacked | Podijeli jedno pored drugog / jedno ispod drugog | |
| Ranking | Rangiranje | Tiers are "nivoi" (Top = Vrh, Good = Dobro, Maybe = Možda, Not now = Ne sada). |
| Trash | Smeće | The `.trash` folder keeps its name. |
| Settings | Postavke | |
| Help | Pomoć | |
| Attachments folder | Folder priloga | |
| Callout | Istaknuti okvir | |
| Replace | Zamijeni | |
| Restore | Vrati | Of a backup; "Undo" is "Poništi". |
| Export / Import | Izvezi / Uvezi | Noun "izvoz", "uvoz". |
