import { Component } from '@angular/core';
import { CONTACTS, TOWN } from '../../data/contacts';

/** Privacy notice. See design-system/pages/privacy.md. */
@Component({
  host: { class: 'mx-auto block max-w-6xl px-4 pt-10 pb-16 sm:px-6 lg:pt-16 lg:pb-24' },
  selector: 'app-privacy-page',
  templateUrl: './privacy-page.html',
})
export class PrivacyPage {
  protected readonly email = CONTACTS.email;
  protected readonly street = CONTACTS.street;
  protected readonly town = TOWN;
}
