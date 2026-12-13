import { Component, booleanAttribute, computed, inject, input } from '@angular/core';
import { NgIcon } from '@ng-icons/core';
import { simpleWhatsapp } from '@ng-icons/simple-icons';
import { CurrentPage } from '../current-page';
import { whatsappUrl } from './whatsapp-url';

/** Main action of the site. On a room page it asks about that room. */
@Component({
  host: { class: 'contents' },
  imports: [NgIcon],
  selector: 'app-whatsapp-button',
  template: `
    <a class="btn btn-primary" target="_blank" rel="noopener noreferrer" [href]="url()">
      <ng-icon [svg]="icon" aria-hidden="true" size="1.25em" />
      {{ label() }}
    </a>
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
