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
  whatsapp: null,
  phone: null,
  email: null,
  street: null,
};

export const MAP_URL =
  'https://www.google.com/maps/search/?api=1&query=Villa+Clori+Salice+Salentino';
