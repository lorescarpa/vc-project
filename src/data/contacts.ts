/** Set to null until the owner provides them: the pages then show a visible placeholder. */
export interface Contacts {
  /** Digits only with the country code, as wa.me expects: 393331234567. */
  whatsapp: string | null;
  /** With the country code: +39 0832 123456. */
  phone: string | null;
  email: string | null;
  street: string | null;
}

export const CONTACTS: Contacts = {
  whatsapp: '393452135092',
  phone: '+39 345 213 5092',
  email: 'info@villaclori.it',
  street: 'Contrada Lecciso',
};

/** Postcode, town and province, after the street. */
export const TOWN = '73015 Salice Salentino (LE)';

/** National identification code of the accommodation (CIN). */
export const CIN = 'LE07506591000038890';

export const MAP_URL =
  'https://www.google.com/maps/search/?api=1&query=Villa+Clori+Contrada+Lecciso+Salice+Salentino';

export const INSTAGRAM_URL = 'https://www.instagram.com/villa_clori/';
export const FACEBOOK_URL = 'https://www.facebook.com/villaclori';
