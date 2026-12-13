# Decisioni architetturali

Ogni voce riporta stato, scelta e motivo. Una decisione superata non si cancella: si segna come
"sostituita da" quella nuova.

## 001 – Contatto diretto, prenotazione in seguito

- **Stato:** accettata, 2026-12-13
- **Scelta:** l'azione principale è il contatto via WhatsApp e telefono. Nessun modulo e nessun backend.
- **In seguito:** una versione successiva si collegherà a un gestionale per prenotare dal sito le
  camere libere. È fuori ambito per ora: non si predispone codice in anticipo.

## 002 – Sito in italiano e inglese

- **Stato:** accettata, 2026-12-13
- **Scelta:** tutto il sito è in due lingue, con un selettore sempre visibile nella testata.
- **Da decidere:** la tecnica (vedi "Decisioni aperte").

## 003 – Tailwind CSS per gli stili

- **Stato:** accettata, 2026-12-13
- **Scelta:** Tailwind CSS con i token del design system in `@theme` e la palette predefinita disattivata.
- **Motivo:** i componenti possono usare solo i colori definiti in `design-system/MASTER.md`.

## 004 – ng-icons per le icone

- **Stato:** accettata, 2026-12-13
- **Scelta:** ng-icons con Lucide per l'interfaccia e Simple Icons solo per il marchio WhatsApp.
- **Motivo:** le icone si importano singolarmente, quindi nel bundle finiscono solo quelle usate.

## 005 – Fontsource per i font

- **Stato:** accettata, 2026-12-13
- **Scelta:** Federo e Source Sans 3 variabile installati come pacchetti Fontsource.
- **Motivo:** nessuna richiesta a servizi esterni per caricare i font.

## 006 – Glicine e Papavero come suite unica

- **Stato:** provvisoria, 2026-12-13
- **Scelta:** nel sito sono una sola voce. Le camere del sito sono quindi sette.
- **Da confermare:** con la struttura. Se sono camere separate, Papavero avrà una voce e una parete proprie.

## 007 – Una pagina per ogni camera

- **Stato:** accettata, 2026-12-13
- **Scelta:** la landing mostra le camere come card con foto e una riga di testo. Ogni card apre la
  pagina della camera, con descrizione completa, servizi e tutte le foto.
- **Motivo:** la landing resta breve; ogni camera ha un indirizzo che si può condividere, indicizzare e
  raggiungere con il tasto Indietro. Una finestra sopra la landing non lo permetterebbe.

## Decisioni aperte

- **Tecnica per le due lingue.** Proposta: i18n integrato di Angular, con pagine prerenderizzate,
  italiano su `/` e inglese su `/en/` (camere su `/camere/iris` e `/en/rooms/iris`). Ogni lingua ha
  un indirizzo proprio, utile per i motori di ricerca. Richiede il pacchetto `@angular/localize`.
- **Riduzione delle foto.** Serve uno strumento che generi le versioni AVIF o WebP dagli originali.
