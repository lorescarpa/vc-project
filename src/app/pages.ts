import { Room } from '../data/rooms';

export type Lang = 'it' | 'en';

/** Language of this build: the translation of this text is the language code itself. */
export const LANG = $localize`:@@lang:it` as Lang;

const HOME_URL: Record<Lang, string> = { it: '/', en: '/en/' };
const ROOMS_PATH: Record<Lang, string> = { it: 'camere', en: 'rooms' };
/** Pages that are neither the home nor a room, with their path in each language. */
const PAGE_PATHS = {
  info: { it: 'informazioni', en: 'info' },
  privacy: { it: 'privacy', en: 'privacy' },
} satisfies Record<string, Record<Lang, string>>;

export type NamedPage = keyof typeof PAGE_PATHS;

/** Anchors of the home sections. */
export const SECTIONS = {
  welcome: $localize`:@@section.welcome:benvenuti`,
  rooms: $localize`:@@section.rooms:camere`,
  comforts: $localize`:@@section.comforts:comfort`,
  breakfast: $localize`:@@section.breakfast:colazione`,
  gallery: $localize`:@@section.gallery:galleria`,
  facts: $localize`:@@section.facts:da-sapere`,
  location: $localize`:@@section.location:dove-siamo`,
  contacts: $localize`:@@section.contacts:contatti`,
};

/** Path of a room inside the current language, for the router. */
export function roomPath(room: Room): string {
  return `${ROOMS_PATH[LANG]}/${room.id}`;
}

/** Paths of the information and privacy pages inside the current language, for the router. */
export const INFO_ROUTE = PAGE_PATHS.info[LANG];
export const PRIVACY_ROUTE = PAGE_PATHS.privacy[LANG];

/** The home is null. */
export type Page = Room | NamedPage | null;

/** Full address of a page in any language. */
export function pageUrl(lang: Lang, page: Page): string {
  if (typeof page === 'string') return HOME_URL[lang] + PAGE_PATHS[page][lang];
  return HOME_URL[lang] + (page ? `${ROOMS_PATH[lang]}/${page.id}` : '');
}
