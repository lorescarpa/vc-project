import { CONTACTS } from '../../data/contacts';
import { Room } from '../../data/rooms';

/** Opens WhatsApp with a message already written, about the room when there is one. */
export function whatsappUrl(room: Room | null, number = CONTACTS.whatsapp): string {
  // Without a number WhatsApp asks whom to write to, so the message can still be checked
  return `https://wa.me/${number ?? ''}?text=${encodeURIComponent(message(room))}`;
}

function message(room: Room | null): string {
  if (!room) {
    return $localize`:@@contact.message.generic:Buongiorno, vorrei informazioni su un soggiorno a Villa Clori.`;
  }
  return room.isSuite
    ? $localize`:@@contact.message.suite:Buongiorno, vorrei sapere se la suite ${room.name}:room: è disponibile.`
    : $localize`:@@contact.message.room:Buongiorno, vorrei sapere se la camera ${room.name}:room: è disponibile.`;
}
