import {
  lucideAirVent,
  lucideBaby,
  lucideBedDouble,
  lucideBedSingle,
  lucideDoorOpen,
  lucideFence,
  lucideLampDesk,
  lucideShowerHead,
  lucideTv,
} from '@ng-icons/lucide';

export interface Photo {
  /** Path inside resources/, without the extension. */
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Service {
  /** SVG source from ng-icons. */
  icon: string;
  label: string;
}

export interface Room {
  /** Also the last part of the page address. */
  id: string;
  name: string;
  /** Background of the card and of the page. Must keep 4.5:1 contrast with the text: see rooms.spec.ts. */
  wall: string;
  isSuite: boolean;
  /** One line for the card. */
  summary: string;
  description: string;
  services: Service[];
  /** The first photo is the large one, also used in the card. */
  photos: Photo[];
}

export const landscape = (src: string, alt: string): Photo => ({
  src,
  alt,
  width: 2560,
  height: 1707,
});
const portrait = (src: string, alt: string): Photo => ({ src, alt, width: 1440, height: 2160 });

const SERVICES = {
  airConditioning: {
    icon: lucideAirVent,
    label: $localize`:@@service.airConditioning:Aria condizionata`,
  },
  furniture: { icon: lucideLampDesk, label: $localize`:@@service.furniture:Armadio e scrivania` },
  bathroom: { icon: lucideShowerHead, label: $localize`:@@service.bathroom:Bagno con doccia` },
  balcony: { icon: lucideFence, label: $localize`:@@service.balcony:Balcone panoramico` },
  cot: { icon: lucideBaby, label: $localize`:@@service.cot:Culla (su richiesta)` },
  privateEntrance: {
    icon: lucideDoorOpen,
    label: $localize`:@@service.privateEntrance:Ingresso autonomo`,
  },
  doubleBed: { icon: lucideBedDouble, label: $localize`:@@service.doubleBed:Letto matrimoniale` },
  singleBed: { icon: lucideBedSingle, label: $localize`:@@service.singleBed:Letto singolo` },
  twoDoubleBeds: {
    icon: lucideBedDouble,
    label: $localize`:@@service.twoDoubleBeds:2 letti matrimoniali`,
  },
  oneSingleBed: {
    icon: lucideBedSingle,
    label: $localize`:@@service.oneSingleBed:1 letto singolo`,
  },
  television: { icon: lucideTv, label: $localize`:@@service.television:Televisione` },
} satisfies Record<string, Service>;

export const ROOMS: Room[] = [
  {
    id: 'girasole',
    name: 'Girasole',
    wall: '#cfe0d3',
    isSuite: false,
    summary: $localize`:@@room.summary.double:Camera matrimoniale.`,
    description: $localize`:@@room.girasole.description:Camera Matrimoniale con un letto a 2 piazze per 2 persone, bagno con doccia, armadio, scrivania, aria condizionata e riassetto camera periodico. La camera dispone di un balcone e della possibilità di inserire una culla.`,
    services: [
      SERVICES.airConditioning,
      SERVICES.furniture,
      SERVICES.bathroom,
      SERVICES.balcony,
      SERVICES.cot,
      SERVICES.privateEntrance,
      SERVICES.doubleBed,
      SERVICES.television,
    ],
    photos: [
      landscape(
        'camere/girasole/Girasole4',
        $localize`:@@photo.Girasole4:Letto con testiera verde accanto a una porta finestra`,
      ),
      landscape(
        'camere/girasole/Girasole3',
        $localize`:@@photo.Girasole3:Cuscini di velluto verde sul letto`,
      ),
      landscape(
        'camere/girasole/Girasole6',
        $localize`:@@photo.Girasole6:Il letto e i due comodini verdi`,
      ),
      landscape(
        'camere/girasole/Girasole7',
        $localize`:@@photo.Girasole7:La camera con il soffitto a volta`,
      ),
      landscape(
        'camere/girasole/Bagno-Girasole',
        $localize`:@@photo.Bagno-Girasole:Bagno con piastrelle verdi e bianche`,
      ),
    ],
  },
  {
    id: 'glicine-papavero',
    name: 'Glicine e Papavero',
    wall: '#ccd5e3',
    isSuite: true,
    summary: $localize`:@@room.glicine-papavero.summary:Due ambienti, per stare insieme con più spazio.`,
    description: $localize`:@@room.glicine-papavero.description:La camera dispone di 2 ambienti autonomi con bagno in comune. Il primo ambiente è una camera tripla con 1 letto matrimoniale e un letto singolo. Il secondo ambiente è una camera matrimoniale con 1 letto matrimoniale. La suite dispone di 2 balconi e della possibilità di inserire una culla.`,
    services: [
      SERVICES.airConditioning,
      SERVICES.furniture,
      SERVICES.bathroom,
      SERVICES.balcony,
      SERVICES.cot,
      SERVICES.privateEntrance,
      SERVICES.twoDoubleBeds,
      SERVICES.oneSingleBed,
      SERVICES.television,
    ],
    photos: [
      landscape(
        'camere/glicine/Glicine3',
        $localize`:@@photo.Glicine3:Glicine: letto bianco davanti alla parete blu-grigia`,
      ),
      landscape(
        'camere/glicine/Glicine5',
        $localize`:@@photo.Glicine5:Glicine: il letto e la porta finestra`,
      ),
      landscape(
        'camere/glicine/Glicine6',
        $localize`:@@photo.Glicine6:Glicine: il letto e l’armadio a specchio`,
      ),
      landscape(
        'camere/glicine/Papavero1',
        $localize`:@@photo.Papavero1:Papavero: il letto e la porta finestra`,
      ),
      landscape(
        'camere/glicine/Papavero2',
        $localize`:@@photo.Papavero2:Papavero: soffitto a volta e pavimento a scacchi`,
      ),
      landscape(
        'camere/glicine/Glicine-Papavero2',
        $localize`:@@photo.Glicine-Papavero2:Il corridoio tra i due ambienti`,
      ),
      landscape(
        'camere/glicine/Bagno-Glicine-Papavero2',
        $localize`:@@photo.Bagno-Glicine-Papavero2:Bagno con doccia e piastrelle blu`,
      ),
    ],
  },
  {
    id: 'iris',
    name: 'Iris',
    wall: '#eadcc3',
    isSuite: false,
    summary: $localize`:@@room.summary.double:Camera matrimoniale.`,
    description: $localize`:@@room.iris.description:Camera Matrimoniale con un letto a 2 piazze per 2 persone, bagno con doccia, armadio, scrivania, aria condizionata e riassetto camera periodico.`,
    services: [
      SERVICES.airConditioning,
      SERVICES.furniture,
      SERVICES.bathroom,
      SERVICES.privateEntrance,
      SERVICES.doubleBed,
      SERVICES.television,
    ],
    photos: [
      landscape(
        'camere/iris/Iris1',
        $localize`:@@photo.Iris1:Letto con copriletto a rose davanti alla parete sabbia`,
      ),
      landscape(
        'camere/iris/Iris2',
        $localize`:@@photo.Iris2:Il letto visto di lato, con il televisore`,
      ),
      landscape('camere/iris/Iris3', $localize`:@@photo.Iris3:Asciugamani sul copriletto a rose`),
      landscape(
        'camere/iris/IrisBagno',
        $localize`:@@photo.IrisBagno:Bagno con mosaico azzurro e doccia`,
      ),
    ],
  },
  {
    id: 'margherita',
    name: 'Margherita',
    wall: '#f9cdb5',
    isSuite: false,
    summary: $localize`:@@room.summary.double:Camera matrimoniale.`,
    description: $localize`:@@room.margherita.description:Camera Matrimoniale con un letto a 2 piazze per 2 persone, bagno con doccia, armadio, scrivania, aria condizionata e riassetto camera periodico. La camera dispone di un balcone.`,
    services: [
      SERVICES.airConditioning,
      SERVICES.furniture,
      SERVICES.bathroom,
      SERVICES.balcony,
      SERVICES.privateEntrance,
      SERVICES.doubleBed,
      SERVICES.television,
    ],
    photos: [
      landscape(
        'camere/margherita/Margherita3',
        $localize`:@@photo.Margherita3:Letto davanti a una parete arancio, sotto travi bianche`,
      ),
      landscape(
        'camere/margherita/Margherita2',
        $localize`:@@photo.Margherita2:Lo scrittoio e il letto`,
      ),
      landscape(
        'camere/margherita/Margherita1',
        $localize`:@@photo.Margherita1:La camera vista dal bagno`,
      ),
      portrait(
        'camere/margherita/Bagno-Margherita',
        $localize`:@@photo.Bagno-Margherita:Bagno con piastrelle gialle e doccia`,
      ),
    ],
  },
  {
    id: 'mimosa',
    name: 'Mimosa',
    wall: '#f1e2a0',
    isSuite: false,
    summary: $localize`:@@room.summary.double:Camera matrimoniale.`,
    description: $localize`:@@room.mimosa.description:Camera Matrimoniale con un letto a 2 piazze per 2 persone, bagno con doccia, armadio, scrivania, aria condizionata e riassetto camera periodico. La camera dispone della possibilità di inserire una culla.`,
    services: [
      SERVICES.airConditioning,
      SERVICES.furniture,
      SERVICES.bathroom,
      SERVICES.cot,
      SERVICES.privateEntrance,
      SERVICES.doubleBed,
      SERVICES.television,
    ],
    photos: [
      landscape(
        'camere/mimosa/Mimosa1',
        $localize`:@@photo.Mimosa1:Letto con testiera intagliata davanti alla parete gialla`,
      ),
      landscape(
        'camere/mimosa/Mimosa2',
        $localize`:@@photo.Mimosa2:Il letto, l’armadio e la finestra`,
      ),
      landscape(
        'camere/mimosa/Mimosa4',
        $localize`:@@photo.Mimosa4:La camera vista dallo scrittoio`,
      ),
      landscape('camere/mimosa/Mimosa3', $localize`:@@photo.Mimosa3:Il letto e l’armadio di legno`),
      landscape(
        'camere/mimosa/MimosaBagno',
        $localize`:@@photo.MimosaBagno:Bagno con piastrelle bianche e gialle`,
      ),
    ],
  },
  {
    id: 'peonia',
    name: 'Peonia',
    wall: '#c3d4ea',
    isSuite: false,
    summary: $localize`:@@room.summary.double:Camera matrimoniale.`,
    description: $localize`:@@room.peonia.description:Camera Matrimoniale con un letto a 2 piazze per 2 persone, bagno con doccia, armadio, scrivania, aria condizionata e riassetto camera periodico. La camera dispone della possibilità di inserire una culla.`,
    services: [
      SERVICES.airConditioning,
      SERVICES.furniture,
      SERVICES.bathroom,
      SERVICES.cot,
      SERVICES.privateEntrance,
      SERVICES.doubleBed,
      SERVICES.television,
    ],
    photos: [
      landscape(
        'camere/peonia/Peonia3',
        $localize`:@@photo.Peonia3:Letto davanti a una parete blu, sotto travi bianche`,
      ),
      landscape('camere/peonia/Peonia5', $localize`:@@photo.Peonia5:I letti visti dallo scrittoio`),
      landscape(
        'camere/peonia/Peonia2',
        $localize`:@@photo.Peonia2:I letti con gli asciugamani piegati`,
      ),
      portrait(
        'camere/peonia/Bagno-Peonia',
        $localize`:@@photo.Bagno-Peonia:Bagno con piastrelle blu e bianche`,
      ),
    ],
  },
  {
    id: 'zagara',
    name: 'Zagara',
    wall: '#f3d3b3',
    isSuite: false,
    summary: $localize`:@@room.summary.triple:Camera tripla.`,
    description: $localize`:@@room.zagara.description:Camera tripla con un letto matrimoniale a 2 piazze per 2 persone, 1 letto singolo a una piazza per 1 persona, 2 bagni con doccia, armadio, scrivania, aria condizionata e riassetto camera periodico. La camera dispone di affaccio sul giardino e della possibilità di inserire una culla.`,
    services: [
      SERVICES.airConditioning,
      SERVICES.furniture,
      SERVICES.bathroom,
      SERVICES.cot,
      SERVICES.privateEntrance,
      SERVICES.doubleBed,
      SERVICES.singleBed,
      SERVICES.television,
    ],
    photos: [
      landscape(
        'camere/zagara/Zagara3',
        $localize`:@@photo.Zagara3:Letto con testiera sagomata davanti alla parete albicocca`,
      ),
      landscape(
        'camere/zagara/Zagara1',
        $localize`:@@photo.Zagara1:La camera con il letto e l’armadio`,
      ),
      landscape(
        'camere/zagara/Zagara2',
        $localize`:@@photo.Zagara2:La poltrona e l’armadio di legno`,
      ),
      landscape('camere/zagara/Zagara4', $localize`:@@photo.Zagara4:Il letto visto dal comodino`),
      landscape(
        'camere/zagara/ZagaraBagno',
        $localize`:@@photo.ZagaraBagno:Bagno in pietra con doccia`,
      ),
    ],
  },
];
