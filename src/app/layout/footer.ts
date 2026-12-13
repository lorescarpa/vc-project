import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SECTIONS } from '../pages';
import { LanguageSwitch } from './language-switch';

@Component({
  host: { class: 'block border-t border-divider py-10' },
  imports: [LanguageSwitch, RouterLink],
  selector: 'app-footer',
  templateUrl: './footer.html',
})
export class Footer {
  protected readonly links = [
    { label: $localize`:@@nav.welcome:La villa`, fragment: SECTIONS.welcome },
    { label: $localize`:@@nav.rooms:Camere`, fragment: SECTIONS.rooms },
    { label: $localize`:@@nav.comforts:Comfort`, fragment: SECTIONS.comforts },
    { label: $localize`:@@nav.breakfast:Colazione`, fragment: SECTIONS.breakfast },
    { label: $localize`:@@nav.grove:Agrumeto`, fragment: SECTIONS.grove },
    { label: $localize`:@@nav.location:Dove siamo`, fragment: SECTIONS.location },
    { label: $localize`:@@contact.title:Contatti`, fragment: SECTIONS.contacts },
  ];
}
