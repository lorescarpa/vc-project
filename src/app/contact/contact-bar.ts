import { Component, inject } from '@angular/core';
import { CallButton } from './call-button';
import { ContactBarState } from './contact-bar-limit';
import { WhatsappButton } from './whatsapp-button';

/** Contact buttons fixed at the bottom of the screen, on phones and tablets. */
@Component({
  host: {
    '[class.invisible]': '!state.visible()',
    class:
      'fixed inset-x-0 bottom-0 z-20 grid grid-cols-2 gap-2 border-t border-divider bg-surface px-4 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] sm:px-6 lg:hidden',
    role: 'group',
    'aria-label': $localize`:@@contact.title:Contatti`,
  },
  imports: [CallButton, WhatsappButton],
  selector: 'app-contact-bar',
  template: `
    <app-whatsapp-button compact />
    <app-call-button />
  `,
})
export class ContactBar {
  protected readonly state = inject(ContactBarState);
}
