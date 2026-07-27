# Pannelli culturali ATLS

Prime bozze dei sette pannelli permanenti sulla lotta svizzera per la nuova palestra dell’Associazione Ticinese Lotta Svizzera (ATLS) a Sigirino.

## Stato del progetto

Questa consegna è una **bozza museale e di prestampa**. I PDF sono RGB e devono essere convertiti e verificati dalla tipografia. Fotografie ATLS, dati interni e logo vettoriale richiedono conferma prima della produzione definitiva.

## Installazione

Requisiti: Node.js 22 o superiore e Chromium installato da Playwright.

```bash
npm install
npx playwright install chromium
```

Su PowerShell con policy restrittiva usare `npm.cmd` e `npx.cmd`.

## Comandi

```bash
npm run dev          # anteprima Vite
npm run build        # build multipagina
npm run validate     # struttura, fonti, QR e layout
npm test             # test Node
npm run export       # alias dell'esportazione completa
npm run export:all   # PNG, PDF, SVG e overview
```

La homepage confronta i sette pannelli. Ogni pannello ha modalità preview e stampa; `?mode=print` mostra abbondanza e area tecnica.

## Struttura

- `src/panels/`: sette entry HTML.
- `data/panels.json`: contenuto canonico renderizzato.
- `content/`: copie editoriali leggibili in Markdown.
- `research/` e `data/sources/`: ricerca, affermazioni e provenienze.
- `public/`: logo, fotografie di bozza, mappe e QR.
- `exports/`: PDF RGB, PNG di anteprima, SVG e overview.
- `docs/`: linee guida, fact-check, diritti, prestampa e domande.
- `tests/`: controlli automatici.

## Aggiornare contenuti, immagini e QR

1. Modificare `data/panels.json` e il Markdown corrispondente.
2. Registrare ogni nuova affermazione in `data/sources/text-sources.*`.
3. Registrare ogni immagine in `data/sources/image-sources.*`; non impostare `authorized: yes` senza prova.
4. Aggiornare `data/qr-links.json`, poi eseguire `npm run generate:qr`.
5. Eseguire test, validazione ed export.
6. Aggiornare `docs/fact-check-report.md`.

## Checklist prima della stampa

- [ ] Revisione firmata di ESV/ISV per regole, tecniche e terminologia.
- [ ] Dati storici e attuali confermati dal comitato ATLS.
- [ ] Versione vettoriale ufficiale del logo ATLS.
- [ ] Autorizzazioni e liberatorie per ogni fotografia.
- [ ] Prova QR dai telefoni reali alla dimensione finale.
- [ ] Profilo ICC, supporto, finitura, abbondanza e PDF/X concordati con la tipografia.
- [ ] Conversione RGB → CMYK e prova colore professionale.

Vedi [prossimi passi](docs/next-steps.md), [report fact-check](docs/fact-check-report.md) e [specifiche di stampa](docs/printing-specifications.md).
