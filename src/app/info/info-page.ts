import { Component } from '@angular/core';
import { NgIcon } from '@ng-icons/core';
import { lucideMapPin } from '@ng-icons/lucide';
import { CONTACTS, MAP_URL, TOWN } from '../../data/contacts';
import { AREA_HIGHLIGHTS, FOOD, INFO_GROUPS, NEARBY, TRAVEL } from '../../data/info';
import { Button } from '../button/button';
import { CallButton } from '../contact/call-button';
import { ContactBarLimit } from '../contact/contact-bar-limit';
import { WhatsappButton } from '../contact/whatsapp-button';

/** See design-system/pages/informazioni.md. */
@Component({
  imports: [Button, CallButton, ContactBarLimit, NgIcon, WhatsappButton],
  selector: 'app-info-page',
  templateUrl: './info-page.html',
})
export class InfoPage {
  protected readonly groups = INFO_GROUPS;
  protected readonly highlights = AREA_HIGHLIGHTS;
  protected readonly places = [
    { title: $localize`:@@info.nearby.title:Nei dintorni`, items: NEARBY },
    { title: $localize`:@@info.food.title:Ristoranti, bar e pasticcerie`, items: FOOD },
    { title: $localize`:@@info.travel.title:Come arrivare`, items: TRAVEL },
  ];
  protected readonly street = CONTACTS.street;
  protected readonly town = TOWN;
  protected readonly mapUrl = MAP_URL;
  protected readonly pin = lucideMapPin;
}
