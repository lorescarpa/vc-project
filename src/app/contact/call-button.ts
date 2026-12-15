import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { lucidePhone } from '@ng-icons/lucide';
import { CONTACTS } from '../../data/contacts';
import { Button } from '../button/button';
import { SECTIONS } from '../pages';

/** Starts a phone call. Until there is a number it leads to the contact section. */
@Component({
  host: { class: 'contents' },
  imports: [Button, RouterLink],
  selector: 'app-call-button',
  template: `
    @if (phone) {
      <a appButton i18n="@@contact.call" [icon]="icon" [href]="'tel:' + phone">Chiama</a>
    } @else {
      <a appButton i18n="@@contact.call" routerLink="/" [icon]="icon" [fragment]="contactSection"
        >Chiama</a
      >
    }
  `,
})
export class CallButton {
  protected readonly icon = lucidePhone;
  protected readonly phone = CONTACTS.phone?.replaceAll(' ', '');
  protected readonly contactSection = SECTIONS.contacts;
}
