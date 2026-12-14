import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Button } from '../button/button';

@Component({
  host: { class: 'mx-auto block max-w-6xl px-4 py-16 sm:px-6 lg:py-24' },
  imports: [Button, RouterLink],
  selector: 'app-not-found',
  template: `
    <h1 i18n="@@notFound.title" class="lg:text-[3rem]">Pagina non trovata</h1>
    <p i18n="@@notFound.text" class="mt-4 text-lg lg:text-xl">
      L’indirizzo non esiste o è cambiato.
    </p>
    <a appButton i18n="@@notFound.home" routerLink="/" class="mt-6">Vai alla home</a>
  `,
})
export class NotFound {}
