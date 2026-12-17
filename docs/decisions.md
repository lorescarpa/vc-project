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
- **Tecnica:** vedi la decisione 008.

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

## 008 – Lingue con il sistema integrato di Angular

- **Stato:** accettata, 2026-12-14
- **Scelta:** i18n di Angular con `@angular/localize`. Italiano su `/`, inglese su `/en/` (camere su
  `/camere/iris` e `/en/rooms/iris`). L'italiano è la lingua dei sorgenti, le traduzioni stanno in
  `src/locale/messages.en.xlf`.
- **Motivo:** ogni lingua ha un indirizzo proprio, utile per i motori di ricerca, e il browser scarica
  solo la sua. Se manca una traduzione la build si ferma.

## 009 – Foto ottimizzate con sharp

- **Stato:** accettata, 2026-12-14
- **Scelta:** uno script con `sharp`, usato solo in sviluppo e in build, crea da `resources/` versioni
  WebP larghe 640, 1024, 1600 e 2560px in `public/photos/`. I file generati non vanno in git.
- **Motivo:** gli originali superano anche 1 MB; così il telefono scarica solo la misura che gli serve.

## 010 – Sito statico

- **Stato:** accettata, 2026-12-14
- **Scelta:** tutte le pagine sono prerenderizzate in fase di build. Non c'è un server applicativo.
- **Motivo:** il sito non ha dati che cambiano (decisione 001). Si rivedrà con il gestionale.

## 011 – Una pagina Informazioni separata dalla home

- **Stato:** accettata, 2026-12-16
- **Scelta:** i dettagli pratici (arrivo e partenza, servizi, piscina, animali, pagamenti, dintorni,
  ristoranti, come arrivare) stanno in una pagina propria, `/informazioni` e `/en/info`. La home ne
  mostra solo un riassunto nella sezione Da sapere e i tre punti della zona in Dove siamo, con un
  link alla pagina.
- **Motivo:** la home resta breve e sul telefono si arriva presto ai contatti; chi ha già deciso
  trova tutto in un indirizzo che si può condividere.

## 012 – Bandiere disegnate nel codice

- **Stato:** accettata, 2026-12-17
- **Scelta:** le bandiere del selettore di lingua (Italia per l'italiano, Regno Unito per l'inglese)
  sono SVG scritti nel componente `Flag`, un'eccezione alla decisione 004. Accanto alla bandiera c'è
  sempre il nome della lingua, o è nel nome del pulsante per gli screen reader.
- **Motivo:** Lucide e Simple Icons non hanno bandiere; due SVG piccoli evitano una nuova dipendenza.
  Le bandiere indicano Paesi e non lingue: per questo non sono mai l'unica indicazione.

## Decisioni aperte

- **Dominio e hosting.** Servono per gli indirizzi assoluti richiesti dai motori di ricerca
  (`canonical`, `hreflang`, anteprime social) e per configurare la pagina non trovata.
