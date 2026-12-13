import { Component, DOCUMENT, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { WhatsappButton } from '../contact/whatsapp-button';
import { SECTIONS } from '../pages';
import { LanguageSwitch } from './language-switch';

@Component({
  host: { class: 'sticky top-0 z-20 block border-b border-divider bg-canvas' },
  imports: [LanguageSwitch, RouterLink, WhatsappButton],
  selector: 'app-header',
  templateUrl: './header.html',
})
export class Header {
  private readonly document = inject(DOCUMENT);
  protected readonly sections = SECTIONS;

  protected skipToContent(): void {
    this.document.getElementById('main')?.focus();
  }
}
