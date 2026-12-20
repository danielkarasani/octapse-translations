# Glossary: Croatian (`hr`)

Machine-drafted (AI), review by native speakers welcome.

## Conventions
- Form of address: informal "ti", as current Croatian apps do. Buttons and menu items are an imperative singular or a noun ("Spremi", "Premjesti u mapu", "Nova bilješka"). Where a sentence addresses the user, use the singular imperative ("Odaberi bilješku", "Pokušaj ponovno") and "tvoj/tvoja/tvoje" in lower case. Never "vi/vaš".
- Avoid gendered past tense that addresses the user ("otvorio si", "odabrala si"). Use the passive, an impersonal form or a noun instead ("Bilješka je spremljena", "Datoteka se nije mogla otvoriti"). Statements about the app may use the masculine as usual.
- Quotation marks: „…“ (the English “…” around names and titles become „…“). Apostrophes in English possessives disappear (Octapseova, "Octapseu").
- Sentence case everywhere: buttons, menu items, titles and labels start with a capital and have no other capitals except proper names (Octapse, Markdown, WebDAV, Nextcloud, Obsidian). Full sentences end with a full stop; labels, buttons and titles have none. No exclamation marks.
- Punctuation: ellipsis "…" stays the single character; the list separator " · " and the dash "—" stay as in the source. Percent is written with a space: "{n} %".
- Plurals: Croatian has the CLDR forms `one` (1, 21, 31, … but not 11), `few` (2–4, 22–24, … but not 12–14) and `other` (0, 5–20, 25–30, …; this is the plain key). Every plural group keeps the source keys and gets `.few`, e.g. "1 bilješka", "{count} bilješke", "{count} bilješki". `.many` is not used. Where the source `.one` text has no `{count}` it is written with a literal "1" (as the checker requires), so 21, 31 … show the `.one` text only where the app maps them there; where the source `.one` has `{count}`, so does ours. Groups whose texts do not really depend on a number get the same wording in `.few`.
- Counting with "{count}" before a noun: nominative singular for 1, 21 …; genitive singular for 2–4 ("{count} bilješke", "{count} datoteke"); genitive plural for 0 and 5+ ("{count} bilješki", "{count} datoteka"). Where a sentence would need a case after a preposition, the text is built as "label: {count}" instead ("Izvezeno bilješki: {count}").
- Keyboard keys: Croatian keyboards use the English labels, so they stay as in the source: `Ctrl`, `Shift`, `Alt`, `Enter`, `Esc`, `Tab`, `Backspace`, `F11`. Shortcuts stay as written (`Ctrl+O`).
- Weekday short forms: Pon, Uto, Sri, Čet, Pet, Sub, Ned.
- Markdown the user types stays as it is: `[[poveznica]]` only where the source shows a literal example; `#tag`, `@due(…)`, `- [ ]` and file names such as `Inbox.md` are never translated. The text that names the Inbox note says "Inbox" / "Inbox.md".
- File and folder names the app writes stay English: `Inbox.md`, the practice folder „Octapse practice“, `.trash`.
- Names of other apps and file formats stay as written (Obsidian, Logseq, Joplin, UpNote, Bear, Notion, Evernote, Apple Notes, Excalidraw, Typst, Nextcloud, PDF, HEIC, Zip, KaTeX, LaTeX).
- Vault term: "spremište" (neuter), "u spremištu". Not "trezor": nothing is encrypted.
- Standard Croatian vocabulary: "datoteka", "mapa", "izbornik", "postavke", "zadatak", "tjedan", "poveznica" (not Serbian "fajl", "folder", "podešavanja").

## Terms
| English | Hrvatski | Note |
|---|---|---|
| Vault | Spremište | Neuter, "u spremištu". The folder that holds the notes. Not "trezor". |
| Note | Bilješka | 1 bilješka, 2–4 bilješke, 5 bilješki. |
| Backlink | Povratna poveznica | Plural "povratne poveznice", genitive plural "povratnih poveznica". |
| Link | Poveznica | Plural "poveznice", genitive plural "poveznica". The `[[link]]` syntax stays as typed. Verb "povezati". |
| Embed | Ugrađeni sadržaj | Verb "ugraditi"; "ugrađena bilješka" for an embedded note. |
| Tag | Oznaka | Genitive plural "oznaka". `#tag` stays as typed. |
| Mention | Spomen | Plural "spomeni". "Nepovezani spomeni" = unlinked mentions. |
| Task | Zadatak | Plural "zadaci", genitive plural "zadataka". |
| Due date | Rok | "due" = "rok", "overdue" = "zakašnjelo". |
| Capture | Brzi zapis | The text written is a "brza bilješka". |
| Inbox | Inbox | Kept in English, as the file is `Inbox.md`. Not "pristigla pošta" (that is e-mail). |
| Daily note | Dnevna bilješka | Plural "dnevne bilješke". |
| Today | Danas | The view. "Today's note" = "Današnja bilješka". |
| Planner | Planer | |
| Reminder | Podsjetnik | Plural "podsjetnici". |
| Kanban board | Kanban ploča | Columns "za napraviti", "u tijeku", "gotovo" only where the source names them. |
| Eisenhower matrix | Eisenhowerova matrica | |
| Canvas | Platno | |
| Whiteboard | Bijela ploča | Not "ploča" alone (that is the Kanban board). |
| Mind map | Mentalna mapa | |
| Graph | Graf | The picture of linked notes. |
| Ink | Rukopis | Handwriting and drawing with a pen or finger. |
| Template | Predložak | Plural "predlošci". |
| Module | Modul | Plural "moduli". |
| Sync | Sinkronizacija | Verb "sinkronizirati". |
| Backup | Sigurnosna kopija | Plural "sigurnosne kopije". Short form "kopija". |
| Snapshot | Snimka | State of files saved before a large change. |
| Search | Pretraživanje | Verb "pretraživati"; "Search" as a tab and field label = "Traži". |
| Command palette | Paleta naredbi | |
| Quick switcher | Brzi prelazak | Opening a note by typing part of its name. |
| Focus | Fokus | "Način fokusa" for the mode. |

## Further terms
| English | Hrvatski | Note |
|---|---|---|
| Theme | Tema | A preset of it: "stil teme". |
| Accent colour | Boja naglaska | |
| Pane | Okno | A side panel = "bočna ploča". |
| Sidebar | Bočna traka | |
| Toolbar | Alatna traka | |
| Upcoming | Nadolazeće | |
| Pin / Unpin | Prikvači / Odvoji | |
| Split side by side / stacked | Podijeli uz bok / jedno ispod drugog | |
| Order (of a folder) | Redoslijed | |
| Ranking | Rangiranje | Tiers are "razine" (Top = Vrh, Good = Dobro, Maybe = Možda, Not now = Ne sada). |
| Callout | Istaknuti okvir | |
| Footnote | Fusnota | Not "bilješka" (that is the note). |
| Trash | Smeće | |
| Settings | Postavke | |
| Help | Pomoć | |
| Attachments folder | Mapa priloga | |
| Restore (a backup) | Obnovi | Noun "obnova". |
| Undo | Poništi | |
| Rescan | Ponovno skeniraj | |
