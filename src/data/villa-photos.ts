import { Photo, landscape } from './rooms';

const photo = (src: string, width: number, height: number, alt: string): Photo => ({
  src: `generali/${src}`,
  alt,
  width,
  height,
});

/** Photos of the villa in the home: outside, the grove, the common rooms and the façade. */
export const VILLA_PHOTOS: Photo[] = [
  photo(
    'Piscina',
    1200,
    580,
    $localize`:@@photo.Piscina:La piscina vista dall’alto, tra palme e ombrelloni, con il gazebo in fondo`,
  ),
  photo(
    'Piscina2',
    1200,
    680,
    $localize`:@@photo.Piscina2:L’acqua azzurra della piscina e il bordo in cotto, sotto il cielo blu`,
  ),
  photo(
    'Veranda2',
    1200,
    1330,
    $localize`:@@photo.Veranda2:Il portico con un tavolo in ferro battuto, poltrone di vimini e la scala esterna`,
  ),
  photo(
    'Veranda',
    1200,
    1360,
    $localize`:@@photo.Veranda:Divano e poltrone di vimini bianco sotto il portico`,
  ),
  landscape(
    'generali/Agrumeto-scaled',
    $localize`:@@home.grove.photo:Alberi di agrumi con i tronchi bianchi lungo un vialetto di pietra`,
  ),
  landscape(
    'generali/Agrumeto2-scaled',
    $localize`:@@photo.Agrumeto2:Prato all’ombra di un agrume dal tronco imbiancato, con altri alberi sullo sfondo`,
  ),
  landscape(
    'generali/Agrumeto3-scaled',
    $localize`:@@photo.Agrumeto3:Due tronchi imbiancati a calce in primo piano e il giardino di agrumi dietro`,
  ),
  photo(
    'Reception',
    1200,
    1340,
    $localize`:@@photo.Reception:Il soggiorno con due divani a quadri, quadri alle pareti e un tavolino in legno`,
  ),
  landscape(
    'generali/Sala-colazioni-scaled',
    $localize`:@@photo.SalaColazioni:Sala colazioni con tavoli apparecchiati, camino in mattoni e soffitto a volta`,
  ),
  photo(
    'Sala-colazioni4',
    1200,
    1370,
    $localize`:@@photo.SalaColazioni4:Tavolini bianchi nella sala con il soffitto a volta e il camino`,
  ),
  landscape(
    'generali/Sala-colazioni2-scaled',
    $localize`:@@photo.SalaColazioni2:Tavolo con una zucca davanti al camino e a una porta aperta`,
  ),
  landscape(
    'generali/Sala-colazioni3-scaled',
    $localize`:@@home.welcome.photo:Sala bianca con soffitto a volta, tavoli bianchi e pavimento in cotto`,
  ),
  photo(
    'Primo-piano-comune',
    1200,
    800,
    $localize`:@@photo.PrimoPiano:Il pianerottolo del primo piano, con una consolle in legno e il pavimento a disegni verdi`,
  ),
  photo(
    'Scala-interna',
    1200,
    800,
    $localize`:@@photo.ScalaInterna:La scala bianca con la ringhiera nera, illuminata dall’alto`,
  ),
  {
    src: 'generali/front',
    alt: $localize`:@@home.hero.photo:La facciata bianca di Villa Clori, con il portico ad archi e il giardino`,
    width: 2048,
    height: 2048,
  },
];
