# Pagina Informazioni

Tutti i dettagli pratici sul soggiorno e sulla zona. Prevale su [MASTER.md](../MASTER.md) dove
diverge. Si apre dalla testata, dal footer e dai link delle sezioni Da sapere e Dove siamo della
[home](home.md).

## Obiettivo

Rispondere alle domande pratiche prima che arrivino su WhatsApp, e portare chi ne ha altre a
scriverci.

## Indirizzi

- Italiano `/informazioni`, inglese `/en/info`. Il selettore di lingua resta sulla stessa pagina.
- Titolo del browser "Informazioni, Villa Clori"; descrizione propria per i motori di ricerca.

## Struttura

```text
Telefono                      Da lg:
+------------------------+    +-------------------------------------------+
| INFORMAZIONI           |    | INFORMAZIONI                              |
| una riga di intro      |    | una riga di intro                         |
| IL SOGGIORNO           |    | IL SOGGIORNO                              |
| gruppi uno sotto l'altro|   | gruppi su tre colonne                     |
| LA ZONA                |    | LA ZONA: indirizzo, [Apri in Google Maps] |
| indirizzo, [Mappa]     |    | Il mare | Le cantine | Lecce              |
| mare, cantine, Lecce   |    | Nei dintorni | Ristoranti… | Come arrivare|
| elenchi luoghi         |    | ALTRE DOMANDE? [WhatsApp] [Chiama]        |
| ALTRE DOMANDE?         |    +-------------------------------------------+
| [WhatsApp] [Chiama]    |
+------------------------+
```

- `h1` "Informazioni", poi tre `h2`: Il soggiorno, La zona, Altre domande?. Ogni gruppo ha un `h3`.
- **Il soggiorno:** otto gruppi con icona Lucide in `accent` ed elenco puntato (punti `ornament`):
  arrivo e partenza, colazione, piscina, spazi comuni, Wi-Fi e parcheggio, animali, pagamenti,
  ospiti in più. Una colonna, due da `sm:`, tre da `lg:`.
- **La zona:** indirizzo e "Apri in Google Maps", i tre punti (mare, cantine, Lecce), poi tre elenchi
  separati da righe `divider`: nei dintorni, ristoranti bar e pasticcerie, come arrivare. Nome a
  sinistra, tempo in `fg-muted` a destra; se non c'è spazio il tempo va a capo.
- **Altre domande?:** WhatsApp e Chiama come nella sezione Contatti della home.
- La barra contatti compare dopo il titolo e sparisce sulla sezione Altre domande?.

## Contenuti

- Dati da `docs/site-data.md` (fonti: villaclori.it e Hotels.com). Restano fuori le frasi che
  servono solo al sito di prenotazione: traduzione automatica, host professionista, estintore,
  limite ai contanti, condizioni di cancellazione.
- Nomi dei luoghi come li scrivono loro; tempi in minuti d'auto, distanze in km con la virgola.
