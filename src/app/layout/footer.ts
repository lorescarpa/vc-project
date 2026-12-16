import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgIcon } from '@ng-icons/core';
import { simpleFacebook, simpleInstagram } from '@ng-icons/simple-icons';
import { CIN, FACEBOOK_URL, INSTAGRAM_URL } from '../../data/contacts';
import { CurrentPage } from '../current-page';
import { INFO_ROUTE, PRIVACY_ROUTE, SECTIONS } from '../pages';
import { LanguageSwitch } from './language-switch';

@Component({
  host: { class: 'block border-t border-divider' },
  imports: [LanguageSwitch, NgIcon, RouterLink],
  selector: 'app-footer',
  templateUrl: './footer.html',
})
export class Footer {
  protected readonly isHome = inject(CurrentPage).isHome;
  protected readonly cin = CIN;
  protected readonly infoRoute = '/' + INFO_ROUTE;
  protected readonly privacyRoute = '/' + PRIVACY_ROUTE;
  protected readonly infoLabel = $localize`:@@nav.info:Informazioni`;
  protected readonly socials = [
    { name: 'Instagram', url: INSTAGRAM_URL, icon: simpleInstagram },
    { name: 'Facebook', url: FACEBOOK_URL, icon: simpleFacebook },
  ];
  protected readonly links = [
    { label: $localize`:@@nav.welcome:La villa`, fragment: SECTIONS.welcome },
    { label: $localize`:@@nav.rooms:Camere`, fragment: SECTIONS.rooms },
    { label: $localize`:@@nav.comforts:Comfort`, fragment: SECTIONS.comforts },
    { label: $localize`:@@nav.grove:Agrumeto`, fragment: SECTIONS.grove },
    { label: $localize`:@@nav.location:Dove siamo`, fragment: SECTIONS.location },
    { label: $localize`:@@contact.title:Contatti`, fragment: SECTIONS.contacts },
  ];
}
