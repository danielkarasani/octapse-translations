# English source

Exported from the app; do not edit here. Each file is a flat JSON object, key → English text. Wrong English? Open an issue.

## Re-run the export

In the app's repository, with a clone of this one beside it:

```
node tools/i18n/export.mjs ../octapse-translations
```

`en.ts` becomes `core.json`, `en-<area>.ts` becomes `<area>.json`, the texts of a module become `modules/<id>.json`. Keys keep the app's order.
