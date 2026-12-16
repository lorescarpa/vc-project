import { Room } from '../data/rooms';

export type Lang = 'it' | 'en';

/** Language of this build: the translation of this text is the language code itself. */
export const LANG = $localize`:@@lang:it` as Lang;

const HOME_URL: Record<Lang, string> = { it: '/', en: '/en/' };
const ROOMS_PATH: Record<Lang, string> = { it: 'camere', en: 'rooms' };
const INFO_PATH: Record<Lang, string> = { it: 'informazioni', en: 'info' };

/** Anchors of the home sections. */
export const SECTIONS = {
  welcome: $localize`:@@section.welcome:benvenuti`,
  rooms: $localize`:@@section.rooms:camere`,
  comforts: $localize`:@@section.comforts:comfort`,
  breakfast: $localize`:@@section.breakfast:colazione`,
  grove: $localize`:@@section.grove:agrumeto`,
  facts: $localize`:@@section.facts:da-sapere`,
  location: $localize`:@@section.location:dove-siamo`,
  contacts: $localize`:@@section.contacts:contatti`,
};

/** Path of a room inside the current language, for the router. */
export function roomPath(room: Room): string {
  return `${ROOMS_PATH[LANG]}/${room.id}`;
}

/** Path of the information page inside the current language, for the router. */
export const INFO_ROUTE = INFO_PATH[LANG];

/** The home is null. */
export type Page = Room | 'info' | null;

/** Full address of a page in any language. */
export function pageUrl(lang: Lang, page: Page): string {
  if (page === 'info') return HOME_URL[lang] + INFO_PATH[lang];
  return HOME_URL[lang] + (page ? `${ROOMS_PATH[lang]}/${page.id}` : '');
}
