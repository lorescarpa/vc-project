import {
  lucideCalendarClock,
  lucideCircleParking,
  lucideCoffee,
  lucideCreditCard,
  lucideInfo,
  lucidePawPrint,
  lucideSofa,
  lucideWavesLadder,
  lucideWifi,
} from '@ng-icons/lucide';

/** A short fact with its label, for the summaries in the home and in the information page. */
export interface Fact {
  label: string;
  value: string;
}

/** The facts guests ask about most, shown in the home. */
export const KEY_FACTS: Fact[] = [
  {
    label: $localize`:@@info.checkIn:Check-in`,
    value: $localize`:@@info.checkIn.value:dalle 15:00`,
  },
  {
    label: $localize`:@@info.checkOut:Check-out`,
    value: $localize`:@@info.checkOut.value:entro le 11:00`,
  },
  {
    label: $localize`:@@info.breakfast:Colazione`,
    value: $localize`:@@info.breakfast.value:a buffet, dalle 8:30 alle 10:00`,
  },
  {
    label: $localize`:@@info.pool:Piscina`,
    value: $localize`:@@info.pool.value:da maggio a ottobre, dalle 10:00 alle 19:00`,
  },
  {
    label: $localize`:@@info.pets:Animali`,
    value: $localize`:@@info.pets.value:cani e gatti, senza costi aggiuntivi`,
  },
];

/** A group of the information page, with its icon. */
export interface InfoGroup {
  icon: string;
  title: string;
  items: string[];
}

export const INFO_GROUPS: InfoGroup[] = [
  {
    icon: lucideCalendarClock,
    title: $localize`:@@info.arrival.title:Arrivo e partenza`,
    items: [
      $localize`:@@info.arrival.checkIn:Check-in dalle 15:00, a qualsiasi ora.`,
      $localize`:@@info.arrival.checkOut:Check-out entro le 11:00.`,
      $localize`:@@info.arrival.reception:La reception è aperta tutti i giorni dalle 8:00 alle 20:00.`,
      $localize`:@@info.arrival.documents:All’arrivo servono i documenti d’identità di tutti gli ospiti, minori compresi, che devono essere presenti.`,
      $localize`:@@info.arrival.deposit:Per eventuali spese extra chiediamo una carta di credito o di debito, oppure un deposito in contanti.`,
    ],
  },
  {
    icon: lucideCoffee,
    title: $localize`:@@info.breakfast.title:Colazione`,
    items: [
      $localize`:@@info.breakfast.time:A buffet, inclusa nel prezzo, tutti i giorni dalle 8:30 alle 10:00.`,
      $localize`:@@info.breakfast.place:Con prodotti tipici locali, da gustare in sala o in giardino.`,
    ],
  },
  {
    icon: lucideWavesLadder,
    title: $localize`:@@info.pool.title:Piscina`,
    items: [
      $localize`:@@info.pool.season:All’aperto, aperta da maggio a ottobre, dalle 10:00 alle 19:00.`,
      $localize`:@@info.pool.kids:C’è una vasca per bambini.`,
      $localize`:@@info.pool.loungers:Lettini e ombrelloni sono a disposizione degli ospiti.`,
    ],
  },
  {
    icon: lucideSofa,
    title: $localize`:@@info.spaces.title:Spazi comuni`,
    items: [
      $localize`:@@info.spaces.garden:Giardino con agrumeto, area picnic e terrazza.`,
      $localize`:@@info.spaces.hall:Hall con camino e TV negli spazi comuni.`,
      $localize`:@@info.spaces.smoking:Area fumatori.`,
      $localize`:@@info.spaces.luggage:Deposito bagagli.`,
      $localize`:@@info.spaces.stairs:La villa non ha ascensore.`,
    ],
  },
  {
    icon: lucideWifi,
    title: $localize`:@@info.wifi.title:Wi-Fi`,
    items: [
      $localize`:@@info.wifi.text:Wi-Fi gratuito in camera e negli spazi comuni, oltre 25 Mbps.`,
    ],
  },
  {
    icon: lucideCircleParking,
    title: $localize`:@@info.parking.title:Parcheggio`,
    items: [
      $localize`:@@info.parking.free:Parcheggio gratuito all’aperto dentro la proprietà; c’è posto anche lungo la strada.`,
    ],
  },
  {
    icon: lucidePawPrint,
    title: $localize`:@@info.pets.title:Animali`,
    items: [
      $localize`:@@info.pets.allowed:Cani e gatti sono i benvenuti, senza costi aggiuntivi.`,
      $localize`:@@info.pets.service:Gli animali di assistenza sono sempre ammessi.`,
    ],
  },
  {
    icon: lucideCreditCard,
    title: $localize`:@@info.payment.title:Pagamenti`,
    items: [
      $localize`:@@info.payment.methods:Accettiamo contanti e carte di credito e di debito Visa e Mastercard.`,
    ],
  },
  {
    icon: lucideInfo,
    title: $localize`:@@info.extra.title:Ospiti in più`,
    items: [
      $localize`:@@info.extra.guests:Per gli ospiti in più può esserci un supplemento: chiedici il prezzo quando scrivi.`,
    ],
  },
];

/** A place near the villa, with the time to reach it. */
export interface Place {
  name: string;
  distance: string;
}

const byCar = (minutes: number) => $localize`:@@info.byCar:${minutes}:minutes: min in auto`;
const byCarKm = (minutes: number, km: string) =>
  $localize`:@@info.byCarKm:${minutes}:minutes: min in auto, ${km}:km: km`;

/** The three reasons to stay in this part of Salento. */
export const AREA_HIGHLIGHTS: Fact[] = [
  {
    label: $localize`:@@info.area.sea.title:Il mare`,
    value: $localize`:@@info.area.sea.text:La costa ionica è a circa 15 minuti d’auto. Porto Cesareo e Torre Lapillo, con la sabbia chiara e l’acqua bassa, sono da questa parte.`,
  },
  {
    label: $localize`:@@info.area.wine.title:Le cantine`,
    value: $localize`:@@info.area.wine.text:Salice Salentino dà il nome a una DOC. Qui il Negroamaro si beve dove nasce.`,
  },
  {
    label: $localize`:@@info.area.lecce.title:Lecce`,
    value: $localize`:@@info.area.lecce.text:Il barocco in pietra leccese, da vedere la sera, quando la luce scalda le facciate.`,
  },
];

export const NEARBY: Place[] = [
  { name: 'Azienda Vinicola Cantele', distance: byCarKm(4, '3') },
  { name: 'Azienda Vinicola Leone de Castris', distance: byCarKm(6, '4,8') },
  { name: 'Chiesa di Santa Maria del Carmelo', distance: byCarKm(6, '4,5') },
  {
    name: $localize`:@@info.nearby.vincent:Vincent City, la casa dell’artista Vincent Brunetti`,
    distance: byCarKm(9, '6,7'),
  },
  { name: 'Azienda Vitivinicola Masseria Li Veli', distance: byCarKm(16, '11,4') },
];

export const FOOD: Place[] = [
  { name: 'Bar Las Vegas', distance: byCar(4) },
  { name: 'La Locanda', distance: byCar(5) },
  { name: 'L’Orecchietta', distance: byCar(5) },
  { name: 'Doctor B', distance: byCar(6) },
  { name: 'Pasticceria Chèri', distance: byCar(6) },
  { name: 'Il Golosone Pasticceria', distance: byCar(9) },
];

export const TRAVEL: Place[] = [
  { name: $localize`:@@info.travel.saliceVeglie:Stazione di Salice-Veglie`, distance: byCar(6) },
  { name: $localize`:@@info.travel.novoli:Stazione di Novoli`, distance: byCar(8) },
  {
    name: $localize`:@@info.travel.campi:Stazione di Campi Salentina`,
    distance: $localize`:@@info.travel.campi.time:27 min a piedi`,
  },
  { name: $localize`:@@info.travel.airport:Aeroporto di Brindisi (BDS)`, distance: byCar(44) },
];
