import { Component, booleanAttribute, computed, inject, input } from '@angular/core';
import { simpleWhatsapp } from '@ng-icons/simple-icons';
import { Button } from '../button/button';
import { CurrentPage } from '../current-page';
import { whatsappUrl } from './whatsapp-url';

/** Main action of the site. On a room page it asks about that room. */
@Component({
  host: { class: 'contents' },
  imports: [Button],
  selector: 'app-whatsapp-button',
  template: `
    <a
      appButton
      variant="primary"
      target="_blank"
      rel="noopener noreferrer"
      [icon]="icon"
      [href]="url()"
      >{{ label() }}</a
    >
  `,
})
export class WhatsappButton {
  /** Shows only "WhatsApp", where space is tight. */
  readonly compact = input(false, { transform: booleanAttribute });

  private readonly room = inject(CurrentPage).room;
  protected readonly icon = simpleWhatsapp;
  protected readonly url = computed(() => whatsappUrl(this.room()));
  protected readonly label = computed(() => {
    const room = this.room();
    if (this.compact()) return 'WhatsApp';
    return room
      ? $localize`:@@contact.ask:Chiedi di ${room.name}:room:`
      : $localize`:@@contact.write:Scrivici su WhatsApp`;
  });
}
