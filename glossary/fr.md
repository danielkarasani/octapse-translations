# Glossary: French (`fr`)

Machine-drafted (AI), review by native speakers welcome.

France usage. Written to sound like good current French software: short, plain, calm.

## Conventions
- Form of address: no "tu" and no "vous" where it can be avoided, as current French apps do. Buttons, menu items and instructions use the infinitive ("Enregistrer", "Choisir une note", "Ouvrir un dossier"); full sentences are impersonal or about the thing ("La note a changé."). "Vous"/"vos" appears only where a sentence reads unnaturally without it (a few help and tip texts), never "tu".
- Quotation marks: « … » with a no-break space inside each guillemet (U+00A0), around names and titles: « {name} ». Nested quotes: “…”. The English “…” around names become « … ». Apostrophes: ’ (typographic), as in the source.
- Spacing before punctuation: a no-break space (U+00A0) before `:` and a narrow no-break space (U+202F) before `;` `?` `!` and `%`. A no-break space between a number and a unit (`{n} Mo`, `50 Mo`, `5 000`). No space before `.` `,` or `…`. No space is added before `:` inside file names, paths, Markdown syntax or lists of forbidden characters (`# [ ] : * ? " < > |` stays as typed).
- Punctuation otherwise as in the source: labels, buttons and titles have no final full stop; full sentences end with one. No exclamation marks. The ellipsis `…` stays a single character.
- Capitalisation: sentence case only. Buttons, menu items and titles start with a capital and nothing else is capitalised except proper nouns (Octapse, Markdown, WebDAV, Obsidian). Days and months are lower case where they occur inside a sentence; weekday abbreviations are written "Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim".
- Gender: neutral wording is used where natural; a note ("note", f.) is "enregistrée", "liée", "renommée"; a vault ("coffre", m.) is "ouvert". The generic masculine is avoided for people (there are none in the app).
- Anglicisms that French software uses unchanged stay (Tag, Markdown, PDF, Kanban, Typst, Zip); everything else is French. Brand and product names stay as written, and so do the claim "Many arms, one mind." and the names of other apps (Obsidian, Logseq, Joplin, Notion, …).
- Plurals: French has the CLDR forms `one` (0 and 1) and `other`, and `many` only for exact millions, which the app never counts to. No `.many` keys are added. The plain key is the plural, `.one` the singular; note that a `.one` text without `{count}` ("1 note") also covers 0 in French rules.
- Keyboard keys as on French keyboards: `Ctrl` stays, `Shift` becomes `Maj`, `Enter` becomes `Entrée`, `Escape`/`Esc` becomes `Échap`, `Backspace` becomes `Retour arrière`, `Delete` becomes `Suppr`, `PageUp` / `PageDown` become `Pg préc.` / `Pg suiv.`; `Tab`, `Alt`, `F1`… and the Mac keys `Cmd`, `Option` stay. Shortcuts: `Ctrl+Shift+F` → `Ctrl+Maj+F`.
- Units: bytes are `o`, `ko`, `Mo` (not B, kB, MB).
- Placeholders, `[[link]]`, `#tag`, `@due(…)`, `- [ ]`, `Inbox.md`, `.trash`, file extensions and the brand Octapse stay byte-exact.

## Terms
| English | Français | Note |
|---|---|---|
| Vault | coffre | Masculine; plural "coffres". The folder that holds the notes. Not "coffre-fort" (nothing is encrypted); the Obsidian-French term. |
| Note | note | Feminine; plural "notes". "Nouvelle note", "Ouvrir la note". |
| Backlink | rétrolien | Plural "rétroliens"; panel title "Rétroliens". |
| Link | lien | Plural "liens". The `[[link]]` syntax stays as typed. Verb "lier". "Unlinked mention" = "mention non liée". |
| Embed | incorporation | Noun; verb "incorporer"; "note incorporée". |
| Tag | tag | Plural "tags". `#tag` stays as typed. |
| Mention | mention | Plural "mentions". |
| Task | tâche | Plural "tâches". |
| Due date | échéance | "due" = "à échéance"; "overdue" = "en retard"; "Add a due date" = "Ajouter une échéance". |
| Capture | capture | Noun "Capture rapide"; a captured text is a "note rapide". Verb "capturer". |
| Inbox | boîte d’entrée | Not "boîte de réception" (that is mail). The file `Inbox.md` keeps its name. |
| Daily note | note du jour | Plural "notes du jour". |
| Today | Aujourd’hui | The view and the list. |
| Planner | Planificateur | Verb "planifier". |
| Reminder | rappel | Plural "rappels". |
| Kanban board | tableau Kanban | |
| Eisenhower matrix | matrice d’Eisenhower | |
| Canvas | canevas | Module name "Canevas"; the `.canvas` file extension stays. |
| Whiteboard | tableau blanc | |
| Mind map | carte mentale | Plural "cartes mentales". |
| Graph | graphe | The picture of how notes link. |
| Ink | écriture manuscrite | Handwriting and drawing with a pen; "tracer" for the act of drawing. |
| Template | modèle | Plural "modèles"; "note modèle". |
| Module | module | Plural "modules". |
| Sync | synchronisation | Verb and button "Synchroniser". |
| Backup | sauvegarde | Plural "sauvegardes". Verb "sauvegarder". "Restore" = "restaurer". |
| Snapshot | instantané | Plural "instantanés". |
| Search | recherche | Verb "rechercher". |
| Command palette | palette de commandes | |
| Quick switcher | sélecteur rapide | Opening a note by typing part of its name. |
| Focus | concentration | "Mode concentration" for the mode; "Quitter la concentration". |

## Further terms
| English | Français | Note |
|---|---|---|
| Settings | Réglages | Not "Paramètres". "Réglages → Jours". |
| Theme | thème | A preset of it: "préréglage de thème". |
| Pane | volet | |
| Toolbar | barre d’outils | "barre de mise en forme" for the formatting toolbar. |
| Sidebar | barre latérale | |
| Upcoming | À venir | The second list of the task view. |
| Start (view) | Accueil | The first of the six views; "Épingler à l’accueil". |
| Pin / Unpin | Épingler / Détacher | |
| Split side by side / stacked | Diviser côte à côte / en empilant | |
| Reading view | mode lecture | "Modifier" returns to editing. |
| Live preview | aperçu en direct | |
| Callout | encadré | |
| Footnote | note de bas de page | |
| Attachment | pièce jointe | "Dossier des pièces jointes". |
| Ranking | classement | Verb "classer"; tiers are "niveaux" (Top, Bien, Peut-être, Pas maintenant). |
| Order (of a folder) | ordre | "Ordre manuel", "Triés". |
| Trash | corbeille | |
| Practice notes | notes d’exercice | The folder the app writes keeps its English name, "Octapse practice". |
