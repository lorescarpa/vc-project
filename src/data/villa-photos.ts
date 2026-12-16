import { Photo, landscape } from './rooms';

/** Photos of the grove section in the home: the grove, the breakfast room and the façade. */
export const VILLA_PHOTOS: Photo[] = [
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
  landscape(
    'generali/Sala-colazioni-scaled',
    $localize`:@@photo.SalaColazioni:Sala colazioni con tavoli apparecchiati, camino in mattoni e soffitto a volta`,
  ),
  landscape(
    'generali/Sala-colazioni2-scaled',
    $localize`:@@photo.SalaColazioni2:Tavolo con una zucca davanti al camino e a una porta aperta`,
  ),
  landscape(
    'generali/Sala-colazioni3-scaled',
    $localize`:@@home.welcome.photo:Sala bianca con soffitto a volta, tavoli bianchi e pavimento in cotto`,
  ),
  {
    src: 'generali/front',
    alt: $localize`:@@home.hero.photo:La facciata bianca di Villa Clori, con il portico ad archi e il giardino`,
    width: 2048,
    height: 2048,
  },
];
