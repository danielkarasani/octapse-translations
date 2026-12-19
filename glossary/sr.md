# Glossary: Serbian (`sr`)

Machine-drafted (AI), review by native speakers welcome.

## Conventions
- Script: Cyrillic, in standard (ekavian) Serbian: "датотека", "фасцикла", "подешавања", "задатак", "белешка". Kept in Latin: placeholders, Markdown syntax (`[[link]]`, `#tag`, `@due(…)`, `- [ ]`), file names the app writes (`Inbox.md`, `.trash`, "Octapse practice"), the brand Octapse and its claim, product and format names (Markdown, WebDAV, Obsidian, Logseq, Joplin, UpNote, Bear, Notion, Evernote, Apple Notes, Nextcloud, Excalidraw, Typst, PDF, SVG, HEIC, Zip, LaTeX, KaTeX), keyboard keys (`Ctrl`, `Shift`, `Alt`, `Enter`, `Esc`, `Tab`, `Backspace`, `Delete`, `F1`…) and units such as MB and kB. A Latin name takes a hyphen before a Cyrillic ending ("Octapse-ов", "у Obsidian-у").
- Form of address: informal "ти", as current Serbian apps do. Buttons and menu items are imperatives or short noun phrases ("Сачувај", "Премести у фасциклу", "Нова белешка"). Sentences addressed to the user use the singular imperative ("Изабери белешку", "Покушај поново"). Never "Ви/ваш". Possessives in lower case ("твоје белешке").
- Avoid gendered past tense that addresses the user ("отворио си", "отворила си"). Use the passive, a noun or the present tense ("Белешка је сачувана", "Датотека није могла да се отвори"). Statements about the app may use the masculine as usual.
- Quotation marks: „…“ (the English “…” around names and titles become „…“). Apostrophes in English possessives disappear.
- Sentence case everywhere: buttons, menu items, titles and labels start with a capital and have no other capitals except proper names. Full sentences end with a full stop; labels, buttons and titles have none. No exclamation marks.
- Punctuation: ellipsis "…" stays the single character; the list separator " · " and the dash "—" stay as in the source. Percent is written with a space: "{n} %". Thousands use a full stop ("5.000").
- Plurals: Serbian has the CLDR forms `one` (1, 21, 31…, not 11), `few` (2–4, 22–24…, not 12–14) and `other` (0, 5–20, 25–30…; this is the plain key). Every plural group keeps the source keys (`.one` and the plain key) and adds `.few` after them, e.g. "1 белешка", "{count} белешке", "{count} белешака". `.many` is not used. Where the source `.one` text has no `{count}` it reads "1 …" (so 21, 31… also show "1 …"; this follows the Czech and Polish files). Where a sentence is built so that the count stands in the nominative or after a colon ("Замењено у белешкама: {count}"), the `.few` text may equal the plain one.
- Counting with "{count}" before a noun: nominative plural for 2–4 ("{count} белешке"), genitive plural for 0 and 5+ ("{count} белешака", "{count} задатака", "{count} датотека").
- Keys of the CLDR forms follow `Intl.PluralRules("sr")` as `tools/check.mjs --complete` reports.
- Weekday short forms: пон, уто, сре, чет, пет, суб, нед.
- Markdown the user types stays as it is: `[[link]]`, `#tag`, `@due(…)`, `- [ ]`, `Inbox.md`.
- Vault term: "складиште" (neuter, "у складишту"); short "фасцикла" only where it means a plain folder.

## Terms
| English | Српски | Note |
|---|---|---|
| Vault | складиште | Neuter. The folder that holds the notes. Not "сеф": nothing is encrypted. |
| Note | белешка | 1 белешка, 2–4 белешке, 5+ белешака. |
| Backlink | повратна веза | Plural "повратне везе", genitive plural "повратних веза". |
| Link | веза | Plural "везе", genitive plural "веза". The `[[link]]` syntax stays as typed. Verb "повезати". |
| Embed | уграђени садржај | Verb "уградити"; "уграђена белешка". |
| Tag | ознака | Plural "ознаке". `#tag` stays as typed. |
| Mention | помен | Plural "помени"; "неповезани помени" = unlinked mentions. |
| Task | задатак | Genitive plural "задатака". |
| Due date | рок | "истекао рок" = overdue (short: "истекло"). |
| Capture | брза белешка | The text written is a "брза белешка". |
| Inbox | пријемно сандуче | The inbox note is "белешка пријемног сандучета"; the file `Inbox.md` stays. |
| Daily note | дневна белешка | Plural "дневне белешке". |
| Today | Данас | The view. "Today’s note" = "Данашња белешка". |
| Planner | планер | |
| Reminder | подсетник | Plural "подсетници". |
| Kanban board | канбан табла | Columns "за урадити", "у току", "готово". |
| Eisenhower matrix | Ајзенхауерова матрица | |
| Canvas | платно | |
| Whiteboard | бела табла | Not "табла" alone (that is the Kanban board). |
| Mind map | мапа ума | |
| Graph | граф | The picture of linked notes. |
| Ink | рукопис | Handwriting and drawing. |
| Template | шаблон | Plural "шаблони"; "белешка-шаблон". |
| Module | модул | Plural "модули". |
| Sync | синхронизација | Verb "синхронизовати". |
| Backup | резервна копија | Plural "резервне копије". |
| Snapshot | снимак | State of files saved before a large change. |
| Search | претрага | Verb "претражити"; as a field label "Претражи". |
| Command palette | палета команди | |
| Quick switcher | брзо пребацивање | Opening a note by typing part of its name. |
| Focus | фокус | "Режим фокуса" for the mode. |

## Further terms
| English | Српски | Note |
|---|---|---|
| Theme | тема | A preset of it: "предефинисана тема". |
| Accent colour | боја акцента | |
| Pane | окно | |
| Sidebar | бочна трака | |
| Toolbar | трака са алаткама | |
| Upcoming | надолазеће | |
| Pin / Unpin | закачити / откачити | |
| Split side by side / stacked | подели једно поред другог / једно испод другог | |
| Ranking | рангирање | Tiers are "нивои" (Top = Врх, Good = Добро, Maybe = Можда, Not now = Не сада). |
| Order (of a folder) | редослед | |
| Callout | истакнути блок | Not "напомена" (that is a footnote). |
| Footnote | напомена | |
| Reading view | приказ за читање | |
| Live preview | преглед уживо | |
| Trash | смеће | The vault's `.trash` folder. |
| Settings | подешавања | |
| Help | помоћ | |
| Attachments folder | фасцикла прилога | |
| Undo / Redo | опозови / понови | |
| Tick box | поље за потврду | |
