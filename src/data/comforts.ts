import {
  lucideAirVent,
  lucideBath,
  lucideBedDouble,
  lucideCircleParking,
  lucideCoffee,
  lucidePawPrint,
  lucideTrees,
  lucideTv,
  lucideWavesLadder,
  lucideWifi,
} from '@ng-icons/lucide';

export interface Comfort {
  /** SVG source from ng-icons. */
  icon: string;
  title: string;
  text: string;
}

export const COMFORTS: Comfort[] = [
  {
    icon: lucideBedDouble,
    title: $localize`:@@comfort.bed.title:Letti matrimoniali e singoli`,
    text: $localize`:@@comfort.bed.text:Disponiamo di letti matrimoniali e singoli con riassetto camera periodico.`,
  },
  {
    icon: lucideBath,
    title: $localize`:@@comfort.bath.title:Bagno privato`,
    text: $localize`:@@comfort.bath.text:Con prodotti da bagno, accappatoio, bidet, WC, doccia e asciugamani.`,
  },
  {
    icon: lucideAirVent,
    title: $localize`:@@comfort.air.title:Aria condizionata`,
    text: $localize`:@@comfort.air.text:Aria condizionata autonoma freddo/caldo.`,
  },
  {
    icon: lucideTv,
    title: $localize`:@@comfort.tv.title:Arredamento e TV`,
    text: $localize`:@@comfort.tv.text:Ogni stanza dispone di TV, armadio e scrivania.`,
  },
  {
    icon: lucideWifi,
    title: $localize`:@@comfort.wifi.title:WiFi`,
    text: $localize`:@@comfort.wifi.text:Per tutti i nostri ospiti è disponibile il WiFi gratuito.`,
  },
  {
    icon: lucidePawPrint,
    title: $localize`:@@comfort.pet.title:Pet friendly`,
    text: $localize`:@@comfort.pet.text:Cani e gatti sono i benvenuti, senza costi aggiuntivi.`,
  },
  {
    icon: lucideCoffee,
    title: $localize`:@@comfort.coffee.title:Colazione`,
    text: $localize`:@@comfort.coffee.text:Colazione a buffet inclusa, tutti i giorni dalle 8:30 alle 10:00.`,
  },
  {
    icon: lucideWavesLadder,
    title: $localize`:@@comfort.pool.title:Piscina`,
    text: $localize`:@@comfort.pool.text:Piscina all’aperto con vasca per bambini, lettini e ombrelloni, aperta da maggio a ottobre.`,
  },
  {
    icon: lucideTrees,
    title: $localize`:@@comfort.garden.title:Giardino`,
    text: $localize`:@@comfort.garden.text:Giardino comune dove passare momenti di relax.`,
  },
  {
    icon: lucideCircleParking,
    title: $localize`:@@comfort.parking.title:Parcheggio`,
    text: $localize`:@@comfort.parking.text:Parcheggio gratuito all’aperto, dentro la proprietà.`,
  },
];
