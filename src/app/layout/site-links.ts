import { INFO_ROUTE, SECTIONS } from '../pages';

/** A link of the site menu: a section of the home, or another page. */
export interface SiteLink {
  label: string;
  /** Section of the home, when the link leads there. */
  fragment?: string;
  /** Path of the page: the home when there is a fragment. */
  route: string;
}

/** Links of the phone menu and of the footer, in the order of the home. */
export const SITE_LINKS: SiteLink[] = [
  { label: $localize`:@@nav.welcome:La villa`, route: '/', fragment: SECTIONS.welcome },
  { label: $localize`:@@nav.rooms:Camere`, route: '/', fragment: SECTIONS.rooms },
  { label: $localize`:@@nav.comforts:Comfort`, route: '/', fragment: SECTIONS.comforts },
  { label: $localize`:@@nav.gallery:Galleria`, route: '/', fragment: SECTIONS.gallery },
  { label: $localize`:@@nav.location:Dove siamo`, route: '/', fragment: SECTIONS.location },
  { label: $localize`:@@contact.title:Contatti`, route: '/', fragment: SECTIONS.contacts },
  { label: $localize`:@@nav.info:Informazioni`, route: '/' + INFO_ROUTE },
];
