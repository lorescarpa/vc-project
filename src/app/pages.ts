import { Room } from '../data/rooms';

export type Lang = 'it' | 'en';

/** Language of this build: the translation of this text is the language code itself. */
export const LANG = $localize`:@@lang:it` as Lang;

const HOME_URL: Record<Lang, string> = { it: '/', en: '/en/' };
const ROOMS_PATH: Record<Lang, string> = { it: 'camere', en: 'rooms' };

/** Anchors of the home sections. */
export const SECTIONS = {
  welcome: $localize`:@@section.welcome:benvenuti`,
  rooms: $localize`:@@section.rooms:camere`,
  comforts: $localize`:@@section.comforts:comfort`,
  breakfast: $localize`:@@section.breakfast:colazione`,
  grove: $localize`:@@section.grove:agrumeto`,
  location: $localize`:@@section.location:dove-siamo`,
  contacts: $localize`:@@section.contacts:contatti`,
};

/** Path of a room inside the current language, for the router. */
export function roomPath(room: Room): string {
  return `${ROOMS_PATH[LANG]}/${room.id}`;
}

/** Full address of the home, or of a room, in any language. */
export function pageUrl(lang: Lang, room: Room | null): string {
  return HOME_URL[lang] + (room ? `${ROOMS_PATH[lang]}/${room.id}` : '');
}
