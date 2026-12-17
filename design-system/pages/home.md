# Home

Landing del sito, in italiano e in inglese. Prevale su [MASTER.md](../MASTER.md) dove diverge.
Ogni camera ha una pagina propria: vedi [camera.md](camera.md).

## Obiettivo

Chi visita deve capire com'è la villa, scegliere una camera e scrivere su WhatsApp o telefonare.
La prenotazione online non fa parte di questa versione.

## Struttura

| #   | Sezione    | Ancora (IT / EN)              | Contenuto                                          | Foto                         |
| --- | ---------- | ----------------------------- | -------------------------------------------------- | ---------------------------- |
| 1   | Testata    | –                             | logo, menu (da `lg:`), lingua, WhatsApp (da `lg:`) | `Icona.png`                  |
| 2   | Hero       | –                             | nome, sottotitolo, tre parole animate              | video, vedi sotto            |
| 3   | Benvenuti  | `#benvenuti` / `#welcome`     | presentazione e foto della villa, vedi sotto       | quindici foto di `generali/` |
| 4   | Camere     | `#camere` / `#rooms`          | sette card                                         | `resources/camere/`          |
| 5   | Comfort    | `#comfort` / `#comforts`      | dieci voci con icona                               | –                            |
| 6   | Colazione  | `#colazione` / `#breakfast`   | prodotti locali, in giardino o in sala             | `Sala-colazioni-scaled.jpg`  |
| 7   | Dove siamo | `#dove-siamo` / `#location`   | indirizzo, mappa, tre punti della zona             | –                            |
| 8   | Da sapere  | `#da-sapere` / `#good-to-know`| cinque informazioni brevi, link a Informazioni     | –                            |
| 9   | Contatti   | `#contatti` / `#contact`      | WhatsApp, telefono, email                          | –                            |
| 10  | Footer     | –                             | fondo `primary-hover`; menu, lingua, social, CIN, Privacy, nota sull'IA | `logo-w.png` |

La sezione Colazione è nascosta per ora, quindi non compare nei menu. Gli orari della colazione sono
nei Comfort, in Da sapere e nella pagina [Informazioni](informazioni.md).

Un solo `h1` (hero); ogni sezione da 3 a 9 ha un `h2`; il nome della camera nella card è un `h3`.

## Testata

- Fissa in alto, fondo `canvas`, bordo inferiore `divider`. Alta 64px, 80px da `lg:`.
- **Telefono e tablet:** icona e "Villa Clori" in Federo 24px a sinistra; a destra "IT", "EN" e il
  pulsante burger ("Apri il menu"). Il selettore di lingua resta sempre visibile (decisione 002).
- Il burger apre il menu a tutto schermo: in alto la stessa riga della testata con la X ("Chiudi il
  menu"); poi La villa, Camere, Comfort, Dove siamo, Contatti e Informazioni in Federo
  28px; in fondo "Scrivici su WhatsApp" e "Chiama" larghi quanto lo schermo. Mentre è aperto la
  pagina sotto non scorre e Tab resta nel menu; chiuso, il focus torna sul burger. Gli stessi link
  sono nel footer.
- **Da `lg:`** si aggiungono Camere, Comfort, Dove siamo, Informazioni e il pulsante WhatsApp.
  Le foto della villa sono dentro Benvenuti, quindi non hanno un link proprio.
  Informazioni è sottolineato quando la pagina è aperta (`aria-current`).
- Il selettore porta alla stessa pagina nell'altra lingua.

## Hero

```text
Telefono                      Da lg:
+----------------------+      +------------------+------------------+
| Icona VILLA CLORI  IT EN    |                  |                  |
+----------------------+      | VILLA CLORI      |   facciata 1:1   |
| facciata, a tutta    |      | Il tuo b&b di    |   fino al bordo  |
| larghezza, 4:3       |      | charme…          |   destro         |
+----------------------+      | COMFORT          |                  |
|     VILLA CLORI      |      |                  |                  |
| Il tuo b&b di charme |      +------------------+------------------+
| nel cuore del Salento|
|       COMFORT        |
+----------------------+
```

- Testo centrato: "Villa Clori", il sottotitolo "Il tuo b&b di charme nel cuore del Salento" e le
  parole animate. La hero non ha pulsanti: su telefono e tablet WhatsApp e Chiama sono nella barra
  contatti, da `lg:` WhatsApp è nella testata.
- Sotto il titolo, "Competenza", "Comfort" e "Ospitalità" (in inglese "Expertise", "Comfort",
  "Hospitality") si alternano con l'aspetto di un `h2`, centrate. Non sono titoli: gli screen reader
  leggono una volta "Competenza, comfort e ospitalità". Si muovono solo con il video e si fermano
  con il suo pulsante, che si chiama "Metti in pausa video e animazioni".
- La barra contatti compare quando si scorre oltre il titolo "Villa Clori".
- Al posto della foto c'è il video della facciata, animato con l'IA: 6 secondi, senza audio, in ciclo.
  La pagina contiene il suo primo fotogramma (`hero-video.jpg`), che si carica per primo; il video
  si aggiunge nel browser e copre il fotogramma quando parte.
- Pulsante Pausa/Riproduci rotondo, 44px, fondo `surface`, in basso a destra sul video.
- Con `prefers-reduced-motion` o il risparmio dati resta il fotogramma fermo, senza pulsante.
- In fondo alla home il footer dice che il video è generato con l'IA dalla foto della villa.

## Benvenuti

Testo della struttura. Il primo paragrafo è in stile Introduzione, gli altri in stile Testo.

> Benvenuti a Villa Clori, il tuo b&b di charme situato nel Salento, a Salice Salentino. Qui potrai
> vivere un'esperienza unica, immerso nella natura e nella tranquillità, ma senza rinunciare a tutti
> i comfort di una struttura moderna e accogliente.
>
> Villa Clori dispone di quattro tipologie di camere, tutte arredate con gusto e dotate di aria
> condizionata, wi-fi, tv e bagno privato. Potrai scegliere tra le Classic Room, ideali per coppie o
> viaggiatori solitari, le Suite Family, spaziose e confortevoli per famiglie o gruppi di amici, le
> Superior Room, eleganti e raffinate, e le Deluxe Suite, lussuose e romantiche.
>
> Ogni mattina ti aspetta una ricca colazione a base di prodotti tipici locali, da gustare nel
> giardino o in sala. Inoltre, potrai usufruire dei servizi aggiuntivi come il parcheggio privato e
> la piscina.
>
> Villa Clori è il punto di partenza ideale per scoprire le bellezze del Salento, tra mare, arte,
> cultura e gastronomia. Scrivici e organizza la tua vacanza da sogno!

L'ultima frase tornerà a invitare alla prenotazione quando sarà possibile farla dal sito.

## Camere

```text
Telefono e tablet           Da lg:, tutte le righe alte uguali
                            LE CAMERE
LE CAMERE                   +-------------+-------------+-------------+
+-+---------------+ +-+--   |G| tipologia |G| tipologia |I| tipologia |
|G| tipologia     | |G| t   |I| foto      |L| foto      |R| foto      |
|I| foto          | |L| f   |R| [ Info ]  |I| [ Info ]  |I| [ Info ]  |
|R| [ Info ]      | |I| [   +-------------+-------------+-------------+
+-+---------------+ +-+--   | MARGHERITA  | MIMOSA      | PEONIA      |
                            +-------------+-------------+-------------+
                            | ZAGARA      |
                            +-------------+
```

- Card camera di MASTER.md: ognuna sul colore della propria parete. Il nome è in verticale a sinistra
  della foto, come testo e non come link. La foto riempie tutta l'altezza della card anche quando il
  nome è lungo.
- In alto sulla foto tipologia e riassunto in testo `canvas`, su una sfocatura e uno scuro `fg` al
  75%; sotto il testo sfumano a zero in 4rem. Al 75% il testo resta sopra 5,4:1 anche su una foto
  bianca.
- Alla base della foto il pulsante "Info" (variante `wall` del pulsante): largo quanto la foto, fondo
  del colore della parete, testo `fg` (da 9,4:1 a 10,9:1). È l'unico link della card e apre la
  camera; per gli screen reader si chiama "Info" più il nome della camera.
- Fino a `lg:`, carosello M3 "uncontained": card della stessa larghezza in una fila che scorre di
  lato. Si vede l'inizio della card successiva: l'82% della larghezza su telefono, il 45% da `sm:`.
  Ogni card si ferma allineata al margine della pagina; la fila arriva fino al bordo del contenitore.
- Si scorre col dito, senza barra di scorrimento sugli schermi touch. Con Tab si passa da una card
  all'altra e la fila scorre da sola; con `prefers-reduced-motion` lo scorrimento è immediato.
- Da `lg:`, griglia a 3 colonne (3 + 3 + 1): tutte le righe hanno l'altezza della card più alta,
  quindi le card sono tutte uguali.
- Le foto si caricano quando stanno per entrare nello schermo. Se una non si carica resta il
  riquadro `surface-muted` con il testo alternativo.

La riga dice di che camera si tratta: "Camera matrimoniale." (Girasole, Iris, Margherita, Mimosa,
Peonia), "Camera tripla." (Zagara), "Due ambienti, per stare insieme con più spazio." (Glicine e
Papavero). I testi completi, in italiano e in inglese, sono in [content.js](../preview/content.js).

## Comfort

Griglia 5 × 2 da `lg:`, due colonne da `sm:`. Su telefono elenco, con l'icona a sinistra del testo.

| Icona Lucide        | Titolo                       | Testo                                                                          |
| ------------------- | ---------------------------- | ------------------------------------------------------------------------------ |
| `lucideBedDouble`   | Letti matrimoniali e singoli | Disponiamo di letti matrimoniali e singoli con riassetto camera periodico.     |
| `lucideBath`        | Bagno privato                | Con prodotti da bagno, accappatoio, bidet, WC, doccia e asciugamani.           |
| `lucideAirVent`     | Aria condizionata            | Aria condizionata autonoma freddo/caldo.                                       |
| `lucideTv`          | Arredamento e TV             | Ogni stanza dispone di TV, armadio e scrivania.                                |
| `lucideWifi`        | WiFi                         | Per tutti i nostri ospiti è disponibile il WiFi gratuito.                      |
| `lucidePawPrint`    | Pet friendly                 | Nella nostra struttura gli animali domestici sono i benvenuti.                 |
| `lucideCoffee`      | Colazione                    | La colazione è sempre inclusa.                                                 |
| `lucideWavesLadder` | Piscina                      | Piscina comune riservata ai nostri ospiti.                                     |
| `lucideTrees`       | Giardino                     | Giardino comune dove passare momenti di relax.                                 |
| `lucideCircleParking` | Parcheggio                 | Parcheggio privato a disposizione degli ospiti.                                |

I titoli sono etichette (Source Sans 3, peso 600), non `h3`: in Federo non starebbero in cinque colonne.

## Benvenuti, colazione, galleria: disposizione

- Benvenuti: in alto il primo paragrafo, centrato. Sotto la galleria della villa e gli altri tre
  paragrafi: uno sopra l'altro sul telefono; da `lg:` affiancati, con la galleria larga il doppio del
  testo.
- Colazione: foto, titolo, testo; da `lg:` foto a destra del testo.
- Galleria: tutte le foto di `resources/generali/` tranne `hero-video.jpg`, nell'ordine piscina,
  portico, agrumeto, soggiorno, sala colazioni, primo piano e scala, facciata. Fino a `lg:` carosello
  foto di MASTER.md ("Foto 1 di 15").
- Le foto con il logo della struttura sono tagliate in basso per toglierlo; gli originali restano in
  `resources/generali/originali/`, fuori dal sito e da git. Alcune foto sono larghe solo 1200px.
- Da `lg:` galleria: una foto grande in 3:2, larga quanto la sua colonna ma più stretta sugli
  schermi bassi, così le miniature restano in vista; le foto di altra forma sono intere su fondo
  `surface-muted`. Ai lati due pulsanti rotondi da 48px, fondo `surface` ("Foto precedente",
  "Foto successiva"); dopo l'ultima si torna alla prima. Sotto "Foto 1 di 7" e una fila con le
  miniature di tutte le foto: quella mostrata è piena con un contorno `primary`, le altre più
  chiare. Cliccando una miniatura la foto grande cambia; con il focus nella galleria anche le
  frecce della tastiera la cambiano.
- Il cambio è una dissolvenza incrociata di 300ms: la nuova foto compare sopra la vecchia, che resta
  sotto finché la nuova non è caricata. Con `prefers-reduced-motion` il cambio è immediato.
- Il titolo e il testo per ora sono nascosti.

## Da sapere

- Check-in, check-out, colazione, piscina e animali: etichetta in grassetto e valore, ognuno sotto
  una riga `divider`. Una colonna sul telefono, due da `sm:`, cinque da `lg:`.
- Sotto, il link "Tutte le informazioni" con la freccia porta alla pagina Informazioni.

## Dove siamo

- Indirizzo come testo selezionabile e link "Apri in Google Maps".
- Sotto, tre blocchi con `h3`: il mare, le cantine, Lecce (una colonna, tre da `lg:`), poi il link
  "Dintorni, ristoranti e come arrivare" alla pagina Informazioni.
- Nessuna mappa incorporata: caricherebbe servizi esterni e richiederebbe il consenso ai cookie.

## Contatti

- WhatsApp (principale), telefono (secondario), email come link: il numero WhatsApp apre la chat, il
  telefono chiama. Numero ed email sempre scritti
  per intero, perché da computer spesso si copiano.

## Barra contatti (solo sotto `lg:`)

- "WhatsApp" e "Chiama" affiancati, fissi in basso, con margine per l'area sicura
  (`env(safe-area-inset-bottom)`).
- Compare quando i pulsanti della hero escono dallo schermo; sparisce quando si vede la sezione Contatti.
- Quando è nascosta non riceve il focus. La pagina ha spazio in fondo e `scroll-padding-bottom` pari alla sua altezza.

## Testi dell'interfaccia

| Elemento           | Italiano                                                       | Inglese                                                        |
| ------------------ | -------------------------------------------------------------- | -------------------------------------------------------------- |
| Sottotitolo hero   | Bed & breakfast a Salice Salentino, nel Salento                | Bed & breakfast in Salice Salentino, Puglia                    |
| Azione principale  | Scrivici su WhatsApp                                           | Message us on WhatsApp                                         |
| Azione secondaria  | Chiama                                                         | Call us                                                        |
| Link alle camere   | Scopri le camere                                               | See the rooms                                                  |
| Pausa video        | Metti in pausa il video                                        | Pause the video                                                |
| Riproduci video    | Riproduci il video                                             | Play the video                                                 |
| Nota sull'IA       | Il video in apertura è un’animazione creata con l’intelligenza artificiale a partire da una foto della villa.| The opening video is an animation created with artificial intelligence from a photo of the villa.|
| Messaggio generico | Buongiorno, vorrei informazioni su un soggiorno a Villa Clori. | Hello, I'd like some information about staying at Villa Clori. |
| Link alla mappa    | Apri in Google Maps                                            | Open in Google Maps                                            |
| Salto al contenuto | Vai al contenuto                                               | Skip to content                                                |

I nomi delle camere e delle tipologie non si traducono.

## Da fornire

Finché mancano, nel sito resta un segnaposto evidente e non si pubblica.

- Numero WhatsApp, telefono, email, via e numero civico
- Tipologia di ogni camera (Classic Room, Suite Family, Superior Room, Deluxe Suite)
- Orari della colazione; se il parcheggio è gratuito
- Foto della piscina
- Dati legali, codice CIN, informativa privacy
- Logo in formato vettoriale (SVG)

## Fuori da questa versione

- Prenotazione e disponibilità tramite gestionale.
- Recensioni, finché non ce ne sono di vere da pubblicare.
