import { NgTemplateOutlet } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgIcon } from '@ng-icons/core';
import { lucidePhone } from '@ng-icons/lucide';
import { CONTACTS } from '../../data/contacts';
import { SECTIONS } from '../pages';

/** Starts a phone call. Until there is a number it leads to the contact section. */
@Component({
  host: { class: 'contents' },
  imports: [NgIcon, NgTemplateOutlet, RouterLink],
  selector: 'app-call-button',
  template: `
    <ng-template #content>
      <ng-icon [svg]="icon" aria-hidden="true" size="1.25em" />
      <span i18n="@@contact.call">Chiama</span>
    </ng-template>
    @if (phone) {
      <a class="btn btn-secondary" [href]="'tel:' + phone">
        <ng-container [ngTemplateOutlet]="content" />
      </a>
    } @else {
      <a class="btn btn-secondary" routerLink="/" [fragment]="contactSection">
        <ng-container [ngTemplateOutlet]="content" />
      </a>
    }
  `,
})
export class CallButton {
  protected readonly icon = lucidePhone;
  protected readonly phone = CONTACTS.phone?.replaceAll(' ', '');
  protected readonly contactSection = SECTIONS.contacts;
}
