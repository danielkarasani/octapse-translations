# English source

Exported from the app; do not edit here. Each file is a flat JSON object, key → English text. Wrong English? Open an issue.

## Re-run the export

```
git clone --depth 1 https://github.com/danielkarasani/octapse ../octapse
node tools/export.mjs ../octapse
```

`en.ts` becomes `core.json`; `en-<area>.ts` becomes `<area>.json`. Keys keep the app's order. The script only reads the `.ts` files as text; it runs none of their code.
