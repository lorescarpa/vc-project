import { Component, DOCUMENT, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { WhatsappButton } from '../contact/whatsapp-button';
import { INFO_ROUTE, SECTIONS } from '../pages';
import { LanguageSwitch } from './language-switch';
import { MobileMenu } from './mobile-menu';

@Component({
  host: { class: 'sticky top-0 z-20 block border-b border-divider bg-canvas' },
  imports: [LanguageSwitch, MobileMenu, RouterLink, RouterLinkActive, WhatsappButton],
  selector: 'app-header',
  templateUrl: './header.html',
})
export class Header {
  private readonly document = inject(DOCUMENT);
  protected readonly infoRoute = '/' + INFO_ROUTE;
  protected readonly sections = SECTIONS;

  protected skipToContent(): void {
    this.document.getElementById('main')?.focus();
  }
}
