# Villa Clori: design system

I valori esatti stanno in `src/styles/global.css` (`@theme`). I colori delle camere stanno in `src/data/rooms.ts`.

Riferimento per tutte le schermate. I token sono in `@theme` di [src/styles/global.css](../src/styles/global.css). Una pagina con esigenze particolari può avere regole proprie in `design-system/pages/<pagina>.md`, che prevalgono su questo file.

## Idea

La villa è bianca di calce; il colore arriva dal logo e dalle camere. Lo sfondo resta bianco e lascia parlare le foto. Solo le camere portano colore: ogni fiore ha la sua parete.

## Elementi distintivi

- **Ogni camera, la sua parete:** nella landing ogni card ha il colore della sua camera; aprendola, la pagina della camera prende lo stesso colore.

## Regole

- **Pareti solo alle camere:** i colori delle pareti compaiono solo nelle card e nelle pagine delle camere. Tutto il resto ha fondo `canvas`.
- **Un solo pulsante pieno:** `primary` è riservato a WhatsApp. Il telefono è l'alternativa, con il solo bordo.
- **Testo fuori dalle foto:** titoli e pulsanti stanno accanto o sotto la foto, mai sopra.
- **Foto vere:** solo immagini della villa, senza filtri colorati. Niente foto d'archivio. Unica eccezione il video della hero, animato con l'IA dalla foto della facciata: lo dichiara una nota in fondo alla home.
- **Solo fatti confermati:** servizi, orari, prezzi e recensioni si pubblicano solo se forniti dalla struttura.
- **Due lingue:** ogni testo esiste in italiano e in inglese, compresi `alt`, `aria-label` e messaggi WhatsApp.

## Aggiungere una camera o le sue foto

1. Metti le foto in `resources/camere/<nome>/`.
2. Aggiorna `src/data/rooms.ts`: la prima foto è quella grande.
3. Se cambi la parete (`wall`), esegui `npm test`: controlla che testo e link abbiano contrasto 4.5:1.

## Direzione

- **Palette**: tonalità pastello attorno ai colori del logo.

## Colori

Classi Tailwind: `bg-<token>`, `text-<token>`, `border-<token>`. La palette predefinita di
Tailwind è disattivata: niente colori grezzi nei componenti.

Il contrasto è misurato su `canvas`, salvo dove indicato.

| Token           | Valore    | Uso                                            | Contrasto           |
| --------------- | --------- | ---------------------------------------------- | ------------------- |
| `canvas`        | `#F7EDE3` | sfondo della pagina                            | –                   |
| `surface`       | `#F7EDE3` | pulsante secondario, barra contatti            | –                   |
| `surface-muted` | `#FBF6EC` | hover, riquadri interni, attesa delle foto     | –                   |
| `fg`            | `#2E2A25` | testo principale                               | 12,3:1              |
| `fg-muted`      | `#655C50` | testo secondario, didascalie                   | 5,7:1               |
| `primary`       | `#9C5B4B` | azione principale                              | 4,5:1               |
| `primary-hover` | `#795148` | hover dell'azione principale, fondo del footer | 5,9:1               |
| `on-primary`    | `#F7EDE3` | testo su `primary` e nel footer                | 4,5:1 (`primary`)   |
| `link`          | `#795148` | pulsante secondario, link sulle pareti         | 5,9:1               |
| `accent`        | `#3F666E` | link nel testo, icone dei servizi              | 5,4:1               |
| `ornament`      | `#C0A048` | fregi decorativi, mai testo o comandi          | 2,2:1               |
| `danger`        | `#A3261F` | testi e bordi di errore                        | 6,4:1               |
| `success`       | `#2F6B3C` | conferme                                       | 5,5:1               |
| `warning`       | `#8A4A00` | avvisi                                         | 5,9:1               |
| `info`          | `#2F5F8A` | informazioni                                   | 5,8:1               |
| `ring`          | `#795148` | contorno del focus (`canvas` nel footer)       | 5,9:1               |
| `input-border`  | `#8C7F6D` | bordo dei campi (non testo, min. 3:1)          | 3,4:1               |
| `divider`       | `#E6DCCB` | divisori decorativi                            | 1,2:1               |

Il terracotta (`primary`) è al limite del 4,5:1 con il testo crema: non va schiarito. Il blu
(`accent`) è quello del logo, scurito per renderlo leggibile. `ornament` è l'oro del logo.

Il fondo della pagina e delle superfici è un crema chiaro, `#F7EDE3`. `surface-muted` è più chiaro del
fondo: nell'hover i pulsanti secondari si schiariscono invece di scurirsi.

Il footer ha il fondo `primary-hover` con testo, link e contorno del focus `canvas` (5,9:1).

I badge pastello usano il testo del colore di stato su un fondo dello stesso colore al 14%.

### Pareti delle camere

| Camera             | `parete`  | Origine                                  | `fg`   | `link` |
| ------------------ | --------- | ---------------------------------------- | ------ | ------ |
| Girasole           | `#CFE0D3` | arredi verdi (pareti bianche)            | 10,4:1 | 4,9:1  |
| Glicine e Papavero | `#CCD5E3` | parete blu-grigia di Glicine             | 9,6:1  | 4,6:1  |
| Iris               | `#EADCC3` | parete sabbia                            | 10,5:1 | 5,0:1  |
| Margherita         | `#F9CDB5` | parete arancio                           | 9,8:1  | 4,7:1  |
| Mimosa             | `#F1E2A0` | parete gialla                            | 10,9:1 | 5,2:1  |
| Peonia             | `#C3D4EA` | parete blu                               | 9,5:1  | 4,5:1  |
| Zagara             | `#F3D3B3` | parete albicocca                         | 10,0:1 | 4,8:1  |

Sulle pareti si usano solo `fg` per i testi e `link` per i collegamenti (nelle pagine delle camere
`inline-link` prende `text-link`): `fg-muted`, `primary` e `accent` come testo scendono sotto 4.5:1
su alcune. `ring` e le icone `accent` restano sopra 3:1 su tutte.

## Tipografia

- **Federo:** Solo per i titoli, mai sotto i 24 px.
- **Titoli in maiuscolo**: Federo (`font-heading`), applicato a `h1` e `h2`. Gli `h3` sono in Federo senza maiuscolo. Carattere liberty, vicino alle lettere del logo. Il maiuscolo si ottiene con il CSS (`uppercase`), non nel testo.
- Federo esiste solo in peso 400: niente grassetto sui titoli.
- **Testo**: Source Sans 3 variabile (`font-sans`), 16px con interlinea 1,5; mai sotto i 13px.
- **Etichette, pulsanti e titoli dei servizi**: Source Sans 3 in peso 600, senza maiuscolo.
- **Numeri in colonna** (orari, prezzi): `tabular-nums`.
- I font sono nel progetto (pacchetti fontsource): nessuna richiesta a servizi esterni.

| Ruolo              | Font          | Telefono | Da `lg:` | Interlinea |
| ------------------ | ------------- | -------- | -------- | ---------- |
| `h1`               | Federo        | 40px     | 72px     | 1,05       |
| `h2`               | Federo        | 32px     | 48px     | 1,1        |
| `h3`               | Federo        | 24px     | 32px     | 1,2        |
| Introduzione       | Source Sans 3 | 18px     | 20px     | 1,5        |
| Testo              | Source Sans 3 | 16px     | 16px     | 1,5        |
| Didascalie         | Source Sans 3 | 14px     | 14px     | 1,5        |

I paragrafi non superano i 65 caratteri per riga (`max-w-prose`). Titoli con `text-balance`.

## Layout responsive (mobile-first)

- Si progetta prima per il telefono (circa 375px): una colonna, azioni a tutta larghezza.
- Le varianti `sm:`, `md:`, `lg:` aggiungono i layout più larghi: es. elenchi in griglia
  `sm:grid-cols-2 lg:grid-cols-3`, azioni affiancate da `sm:`.
- Contenuto in un contenitore `max-w-6xl` con `px-4`, `sm:px-6`; niente scroll orizzontale.
- Le foto principali possono uscire dal contenitore fino al bordo dello schermo.
- Verifica a 375, 768, 1024 e 1440px, e con zoom al 200%.

## Forme e spaziature

- Angoli `rounded-lg` (8px); pulsanti e badge `rounded-full`. Le foto a tutta larghezza non hanno angoli arrotondati.
- Scala di spaziatura di Tailwind (multipli di 4px); tra elementi vicini `gap-2`–`gap-4`.
- Tra le sezioni `py-16`, `lg:py-24`.
- Bersagli cliccabili alti almeno 44px (`min-h-11`), distanti almeno 8px.
- Niente ombre: le superfici si separano con spazio, parete o `divider`.

## Componenti

| Componente          | Aspetto                                                         | Stati                                                                 |
| ------------------- | --------------------------------------------------------------- | --------------------------------------------------------------------- |
| Pulsante principale | fondo `primary`, testo `on-primary`, peso 600, `min-h-12 px-6`  | hover e premuto: `primary-hover`                                      |
| Pulsante secondario | bordo 1px `primary`, testo `link`, fondo `surface`              | hover e premuto: fondo `surface-muted`                                |
| Pulsante parete     | fondo `parete`, testo `fg`, nessun bordo, ombra `shadow-md`; solo nelle card camera | hover: fondo un po' più scuro; premuto: più scuro |
| Link nel testo      | `accent`, sempre sottolineato; `link` sulle pareti              | hover: sottolineatura più spessa                                      |
| Card camera         | fondo `parete`; foto alta quanto la card (almeno 3:2), nome in verticale a sinistra; in alto sulla foto tipologia e una riga su sfocatura e `fg` al 75%, che sfumano in 4rem sotto il testo; alla base il pulsante parete "Info" | si apre solo dal pulsante; focus: contorno del pulsante |
| Carosello camere    | fino a `lg:` card larghe uguali in fila, la successiva si intravede; da `lg:` griglia | scorre col dito o con Tab                                              |
| Carosello foto      | fino a `lg:` M3 "hero": una foto grande e una striscia della successiva, tutte alte uguali; "Foto 2 di 7" sotto; da `lg:` colonne o galleria con miniature | scorre col dito o con le frecce della tastiera                         |
| Selettore lingua    | pulsante rotondo 44px con la bandiera tonda (28px) della lingua attuale; apre un elenco a comparsa (fondo `surface`, bordo `divider`, `shadow-md`) con bandiera e nome di ogni lingua | elenco sotto il pulsante, sopra se manca spazio; si chiude con Esc o toccando fuori; lingua attiva: peso 600, spunta `accent`, `aria-current="true"` |
| Voce di servizio    | icona Lucide `accent` 28px, titolo in peso 600, testo `fg`      | non interattiva                                                       |
| Barra contatti      | fissa in basso su telefono, fondo `surface`, bordo `divider`    | vedi [home](pages/home.md) e [camera](pages/camera.md)                 |
| Menu del telefono   | fino a `lg:`: pulsante burger 44px nella testata; menu a tutto schermo, fondo `canvas`, link in Federo 28px maiuscolo, WhatsApp e Chiama larghi quanto lo schermo in fondo | si chiude con la X, Esc, un link o cambiando pagina; link attuale sottolineato |

Nella card il link è solo il nome della camera, esteso a tutta la superficie: chi usa uno screen reader
sente "Iris", non l'intero contenuto.
I comportamenti complessi vengono da Angular Primitives, l'aspetto da questi token. Fa eccezione il menu
del telefono: usa l'elemento `<dialog>` del browser, che con `showModal()` tiene il focus dentro, si
chiude con Esc e rende inerte la pagina sotto senza bisogno di librerie. Anche l'elenco del selettore
di lingua usa il browser: è un `popover`, posizionato sotto il pulsante con l'ancoraggio CSS.
I pulsanti che aprono WhatsApp o il telefono sono link (`<a>`), non `button`.

## Foto

- Proporzioni: 3:2 per camere e ambienti, 1:1 per la facciata. Le foto verticali dei bagni si
  mostrano intere, senza ritagliarle in 3:2.
- Gli originali pesano fino a oltre 1 MB: si pubblicano solo versioni ridotte in AVIF o WebP,
  larghe 640, 1024, 1600 e 2560px.
- Tutte passano da `NgOptimizedImage` con dimensioni dichiarate. Solo la foto della hero ha
  `priority`; le altre si caricano quando servono.
- `alt` descrive ciò che si vede ("Letto matrimoniale davanti a una parete arancio"), non il nome del file.

## Movimento

| Cosa                            | Durata | Curva         |
| ------------------------------- | ------ | ------------- |
| Colori di pulsanti e link       | 150ms  | `ease-out`    |
| Apertura e chiusura del menu    | 200ms  | `ease-out`    |

- Il sito è fermo: niente comparse allo scorrimento. Colore e foto bastano.
- Caroselli solo su telefono e tablet, e si muovono solo quando li si scorre: le camere in home e
  le foto (la Galleria in home e le foto delle camere). Da `lg:` diventano griglie; la Galleria in
  home diventa una foto grande con miniature, che cambia solo con un clic o con le frecce.
- Unico video: la hero della home, senza audio e in ciclo, con il pulsante Pausa (sopra il video, in basso a destra). Con `prefers-reduced-motion` o con il risparmio dati resta il primo fotogramma, fermo.
- Nella hero tre parole si alternano in ciclo (2,5s ciascuna; entrano dal basso ed escono in alto con una dissolvenza). Si muovono solo insieme al video: lo stesso pulsante Pausa ferma entrambi, e quando il video resta fermo resta anche la prima parola.
- Con `prefers-reduced-motion` i cambi sono immediati.

## Interazione e accessibilità

- Obiettivo: WCAG 2.2 AA.
- Focus sempre visibile: `outline-2` `outline-ring` con `outline-offset-2` su `:focus-visible`.
- Gli elementi fissi non coprono il focus: `scroll-padding` pari alla loro altezza.
- Transizioni di colore di 150ms; animazioni solo con `motion-safe:`.
- Primo elemento della pagina: link "Vai al contenuto".
- `lang` corretto su ogni versione; parole nell'altra lingua marcate con il proprio `lang`.
- Il significato non sta solo nel colore: il colore della parete accompagna sempre il nome della camera.
- Niente emoji come icone: SVG con `aria-hidden="true"` se decorative.

Per i moduli, quando ce ne saranno:

- Etichette sempre visibili sopra i campi; aiuto ed errori sotto il campo, collegati con
  `aria-describedby`; `aria-invalid` sui campi con errori.
- Errori mostrati dopo che il campo è stato toccato (o all'invio del form).

## Icone

- Libreria [ng-icons](https://ng-icons.github.io/ng-icons): ogni icona è importata singolarmente,
  quindi nel bundle finiscono solo quelle usate.
- **Lucide** (prefisso `lucide…`) per interfaccia e servizi: telefono, mappa, frecce, comfort.
- **Simple Icons** (prefisso `simple…`) solo per il marchio WhatsApp, che Lucide non ha.
- Un'icona accanto al testo è decorativa (nessuna `label`); un pulsante con la sola icona ha
  `aria-label`. Dimensione predefinita `1.25em`, colore ereditato dal testo.

## Logo

- `Logo-colored.png` su bianco, `Logo.png` (bianco) solo su fondi scuri, `Icona.png` per favicon e testata.
- I due loghi sono larghi 232px: non mostrarli oltre i 116px, o risultano sgranati sugli schermi ad alta densità.
