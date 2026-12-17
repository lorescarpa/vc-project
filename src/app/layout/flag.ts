import { Component, input } from '@angular/core';

/**
 * Round flag of a language: Italy for Italian, the United Kingdom for English. Drawn here because
 * the icon sets of the site have no flags (decision 012). It is decorative: the name of the
 * language is always next to it or in the label of its button.
 */
@Component({
  host: {
    class: 'block shrink-0 overflow-hidden rounded-full ring-1 ring-current/25',
    'aria-hidden': 'true',
  },
  selector: 'app-flag',
  template: `
    @switch (code()) {
      @case ('it') {
        <svg class="block size-full" viewBox="0 0 30 30" focusable="false">
          <rect width="10" height="30" fill="#009246" />
          <rect x="10" width="10" height="30" fill="#fff" />
          <rect x="20" width="10" height="30" fill="#ce2b37" />
        </svg>
      }
      @case ('en') {
        <!-- The middle of the Union Jack, simplified: the red diagonals are not offset -->
        <svg class="block size-full" viewBox="15 0 30 30" focusable="false">
          <rect width="60" height="30" fill="#012169" />
          <path d="M0 0 60 30M60 0 0 30" stroke="#fff" stroke-width="6" />
          <path d="M0 0 60 30M60 0 0 30" stroke="#c8102e" stroke-width="2" />
          <path d="M30 0v30M0 15h60" stroke="#fff" stroke-width="10" />
          <path d="M30 0v30M0 15h60" stroke="#c8102e" stroke-width="6" />
        </svg>
      }
    }
  `,
})
export class Flag {
  readonly code = input.required<'it' | 'en'>();
}
