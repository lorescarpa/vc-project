import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgIcon } from '@ng-icons/core';
import { simpleFacebook, simpleInstagram } from '@ng-icons/simple-icons';
import { CIN, FACEBOOK_URL, INSTAGRAM_URL } from '../../data/contacts';
import { CurrentPage } from '../current-page';
import { PRIVACY_ROUTE } from '../pages';
import { LanguageSwitch } from './language-switch';
import { SITE_LINKS } from './site-links';

@Component({
  host: { class: 'block border-t border-divider' },
  imports: [LanguageSwitch, NgIcon, RouterLink],
  selector: 'app-footer',
  templateUrl: './footer.html',
})
export class Footer {
  protected readonly isHome = inject(CurrentPage).isHome;
  protected readonly cin = CIN;
  protected readonly privacyRoute = '/' + PRIVACY_ROUTE;
  protected readonly socials = [
    { name: 'Instagram', url: INSTAGRAM_URL, icon: simpleInstagram },
    { name: 'Facebook', url: FACEBOOK_URL, icon: simpleFacebook },
  ];
  protected readonly links = SITE_LINKS;
}
