# Pagina camera

Dettaglio di una camera: si apre dalle card della [home](home.md). Prevale su [MASTER.md](../MASTER.md) dove diverge.

## Obiettivo

Mostrare bene una camera e portare chi è interessato a chiederne la disponibilità su WhatsApp.

## Indirizzi

- Italiano `/camere/iris`, inglese `/en/rooms/iris`. Un nome inesistente porta alla pagina non trovata.
- Titolo del browser: "Iris, Villa Clori". Il selettore di lingua resta sulla stessa camera.

## Struttura

```text
Telefono                 Da lg:
+-------------------+    +-------------------------------------+
| testata           |    | testata                             |
+-------------------+    +-------------------------------------+
| ← Tutte le camere |    | ← Tutte le camere                   |
| foto 3:2          |    | IRIS            +-----------------+ |
| IRIS              |    | tipologia       |                 | |
| tipologia         |    | descrizione     |   foto 3:2      | |
| descrizione       |    | [Chiedi di Iris]|                 | |
| [ Chiedi di Iris ]|    | [Chiama]        +-----------------+ |
| [ Chiama         ]|    | SERVIZI: quattro colonne            |
| SERVIZI           |    | FOTO: due colonne                   |
| FOTO              |    +-------------------------------------+
+-------------------+    | LE ALTRE CAMERE: sei card piccole   |
| LE ALTRE CAMERE   |    +-------------------------------------+
+-------------------+
```

- Da "Tutte le camere" alla galleria il fondo è la `parete` della camera; "Le altre camere" e il
  footer tornano su `canvas`.
- `h1` è il nome della camera: 40px su telefono, 48px da `lg:` (non 72, perché i nomi lunghi non
  starebbero nella colonna). "Servizi", "Foto" e "Le altre camere" sono `h2`, a 32px anche da `lg:`.
- "Tutte le camere" porta alla sezione Camere della home.
- "Le altre camere" usa una versione ridotta della card, solo foto e nome: righe con la foto a
  sinistra su telefono, tre colonne da `sm:`, sei da 1200px.

## Servizi

L'elenco di servizi della singola camera, fornito dalla struttura: icona e nome, senza descrizione.
Una colonna su telefono, due da `sm:`, quattro da `lg:`. Sotto, un link a tutti i comfort della
villa. Testi ed elenchi sono in [content.js](../preview/content.js).

| Servizio             | Icona Lucide       |
| -------------------- | ------------------ |
| Aria condizionata    | `lucideAirVent`    |
| Armadio e scrivania  | `lucideLampDesk`   |
| Bagno con doccia     | `lucideShowerHead` |
| Balcone panoramico   | `lucideFence`      |
| Culla (su richiesta) | `lucideBaby`       |
| Ingresso autonomo    | `lucideDoorOpen`   |
| Letto matrimoniale   | `lucideBedDouble`  |
| Letto singolo        | `lucideBedSingle`  |
| Televisione          | `lucideTv`         |

## Foto

- Fino a `lg:` stanno nel carosello foto di [MASTER.md](../MASTER.md), tipo M3 "hero": una foto
  grande e, a destra, una striscia di 3rem della successiva. Le foto sono tutte alte quanto una
  orizzontale larga quanto la pagina meno la striscia; le verticali sono intere, quindi più strette.
  Sotto, "Foto 2 di 4" dice dove si è. La lista si chiama "Foto di Iris" per gli screen reader e,
  finché scorre, si raggiunge con Tab e si sposta con le frecce.
- Da `lg:` sono tutte visibili: due colonne; tre se le foto sono tre e tutte orizzontali. Le foto
  verticali dei bagni restano verticali.
- La prima è in alto con `priority`; le altre si caricano quando stanno per entrare nello schermo.

| Camera             | Prima foto        | Altre foto                                                                                       |
| ------------------ | ----------------- | ------------------------------------------------------------------------------------------------ |
| Girasole           | `Girasole4.jpg`   | `Girasole3`, `Girasole6`, `Girasole7`, `Bagno-Girasole`                                          |
| Glicine e Papavero | `Glicine3.jpg`    | `Glicine5`, `Glicine6`, `Papavero1`, `Papavero2`, `Glicine-Papavero2`, `Bagno-Glicine-Papavero2` |
| Iris               | `Iris1.jpg`       | `Iris2`, `Iris3`, `IrisBagno`                                                                    |
| Margherita         | `Margherita3.jpg` | `Margherita2`, `Margherita1`, `Bagno-Margherita`                                                 |
| Mimosa             | `Mimosa1.jpg`     | `Mimosa2`, `Mimosa4`, `Mimosa3`, `MimosaBagno`                                                   |
| Peonia             | `Peonia3.jpg`     | `Peonia5`, `Peonia2`, `Bagno-Peonia`                                                             |
| Zagara             | `Zagara3.jpg`     | `Zagara1`, `Zagara2`, `Zagara4`, `ZagaraBagno`                                                   |

Glicine e Papavero è trattata come un'unica suite, in attesa di conferma.

## Barra contatti (solo sotto `lg:`)

Come nella home, ma WhatsApp apre il messaggio della camera e la barra resta visibile fino in fondo.

## Testi dell'interfaccia

| Elemento          | Italiano                                                       | Inglese                                                    |
| ----------------- | -------------------------------------------------------------- | ---------------------------------------------------------- |
| Ritorno           | Tutte le camere                                                | All rooms                                                  |
| Richiesta         | Chiedi di {camera}                                             | Ask about {camera}                                         |
| Messaggio         | Buongiorno, vorrei sapere se la camera {camera} è disponibile. | Hello, I'd like to know if the {camera} room is available. |
| Titolo servizi    | Servizi                                                        | Amenities                                                  |
| Link ai comfort   | Tutti i comfort della villa                                    | All the villa's comforts                                   |
| Titolo foto       | Foto                                                           | Photos                                                     |
| Titolo card       | Le altre camere                                                | The other rooms                                            |

Per Glicine e Papavero il messaggio usa "la suite" / "suite".

## Da fornire

- Tipologia di ogni camera (Classic Room, Suite Family, Superior Room, Deluxe Suite)
- Conferma su Glicine e Papavero

## In seguito

"Chiedi di {camera}" è il punto in cui si collegherà la prenotazione tramite gestionale.
