# Villa Clori

Sito del B&B Villa Clori, in italiano e in inglese. Angular con pagine prerenderizzate: il risultato
è un insieme di file statici, senza server.

## Comandi

| Comando                | Cosa fa                                                           |
| ---------------------- | ----------------------------------------------------------------- |
| `npm install`          | installa le dipendenze                                            |
| `npm start`            | avvia il sito in italiano su <http://localhost:4200>              |
| `npm run start:en`     | avvia il sito in inglese su <http://localhost:4201>               |
| `npm run build`        | crea il sito nelle due lingue in `dist/villa-clori/browser`       |
| `npm test`             | esegue i test                                                     |
| `npm run photos`       | genera le foto ottimizzate (parte da solo prima di avvio e build) |
| `npm run i18n:extract` | aggiorna `src/locale/messages.xlf` con i testi da tradurre        |

In sviluppo si vede una lingua alla volta. Nella build l'italiano è su `/` e l'inglese su `/en/`.

## Aggiungere o cambiare un testo

1. Scrivi il testo italiano nel template con `i18n="@@pagina.sezione.nome"`, o nel codice con `$localize`.
2. Esegui `npm run i18n:extract`.
3. Copia la voce nuova in `src/locale/messages.en.xlf` e aggiungi la traduzione in `<target>`.

Se manca una traduzione la build si ferma con un errore.

## Dove sono i contenuti

| File                   | Contenuto                                                                           |
| ---------------------- | ----------------------------------------------------------------------------------- |
| `src/data/rooms.ts`    | camere: testi, servizi, foto, colore della parete                                   |
| `src/data/comforts.ts` | comfort della villa                                                                 |
| `src/data/contacts.ts` | WhatsApp, telefono, email, via: finché valgono `null` la pagina mostra "Da fornire" |

I riquadri tratteggiati "Da fornire" usano la classe `todo`: il sito non va pubblicato finché ce n'è uno.

## Foto

Gli originali stanno in `resources/`. Lo script ne crea le versioni WebP in `public/photos/`, che non
va in git. Nei template si usa il percorso senza estensione, sempre con `sizes`:

```html
<img ngSrc="camere/iris/Iris1" width="2560" height="1707" sizes="100vw" alt="…" />
```

## Video della hero

`public/video/hero.mp4` è già ottimizzato e va in git: la build non lo rigenera. Si ottiene
dall'originale di Kling in `resources/generali/` con [ffmpeg](https://ffmpeg.org/), che non fa
parte del progetto. Il ritaglio toglie le filigrane (in alto a sinistra e in basso a destra) e
l'audio; l'ultimo comando salva il primo fotogramma, che la pagina mostra prima del video.

```sh
ffmpeg -i resources/generali/kling_20261216_VIDEO_Hyperreali_1792_0.mp4 -vf crop=864:864:76:0 -an -c:v libx264 -preset veryslow -crf 26 -pix_fmt yuv420p -movflags +faststart public/video/hero.mp4
ffmpeg -i resources/generali/kling_20261216_VIDEO_Hyperreali_1792_0.mp4 -vf crop=864:864:76:0 -frames:v 1 -q:v 1 resources/generali/hero-video.jpg
```

## Documentazione

- [design-system/MASTER.md](design-system/MASTER.md): design system
- [design-system/pages/](design-system/pages/): specifiche delle pagine
- [design-system/preview/index.html](design-system/preview/index.html): anteprima statica
- [docs/decisions.md](docs/decisions.md): decisioni architetturali
