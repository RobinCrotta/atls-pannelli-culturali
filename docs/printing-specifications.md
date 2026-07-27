# Specifiche di prestampa

## Geometria

- taglio: 800 × 1300 mm
- abbondanza: 20 mm per lato
- MediaBox / BleedBox: 840 × 1340 mm
- area di sicurezza: minimo 30 mm all’interno del taglio
- rapporto: 8:13

Conversione: 1 mm = 2,834645669 pt. Il TrimBox è previsto con offset 56,693 pt e dimensione 2267,717 × 3685,039 pt. Chromium non imposta in modo affidabile tutti i box PDF: verificarli e applicarli nel flusso DTP della tipografia.

## Immagini

Le fotografie vengono usate in riquadri. A tutta larghezza 5712 px equivalgono a circa 181 ppi; 4032 px a circa 128 ppi. Nessun asset locale è ideale per un full-bleed da 800 mm a 300 ppi. Testo, QR, mappe e icone restano vettoriali nel PDF.

## Colore

Playwright/Chromium genera PDF RGB, non PDF/X e non CMYK. Gli output sono:

> PDF di prestampa da convertire e verificare presso la tipografia.

La tipografia deve fornire profilo ICC, tipo di supporto, finitura, nero, limite d’inchiostro e standard PDF/X richiesto. Non scegliere un profilo generico in autonomia.

## Go / no-go

Nessuna stampa definitiva finché mancano logo vettoriale, autorizzazioni immagini, revisione ESV/ATLS, QR finali, prova colore e conferma tecnica della tipografia.
