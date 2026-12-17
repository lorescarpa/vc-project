import { Component, computed, inject, signal } from '@angular/core';
import { NgIcon } from '@ng-icons/core';
import { lucideCheck } from '@ng-icons/lucide';
import { CurrentPage } from '../current-page';
import { LANG, pageUrl } from '../pages';
import { Flag } from './flag';

/** Tells apart the switches of a page (header, phone menu, footer). */
let nextId = 0;

/**
 * A round button with the flag of the current language opens the list of the languages. The list is
 * a popover of the browser: it closes with Esc or a tap outside and sits above everything, also
 * above the phone menu. It opens under the button, or above it if there is no room (footer).
 * Each language is a separate build, so these are ordinary links and not router links.
 */
@Component({
  host: { class: 'block' },
  imports: [Flag, NgIcon],
  selector: 'app-language-switch',
  template: `
    <button
      type="button"
      class="grid size-6 place-items-center rounded-full hover:bg-current/10 hover:brightness-85 hover:cursor-pointer"
      aria-label="Lingua: italiano"
      i18n-aria-label="@@layout.language.current"
      [attr.popovertarget]="panelId"
      [attr.aria-expanded]="open()"
      [attr.style]="'anchor-name: ' + anchor"
    >
      <app-flag class="size-5" [code]="current" />
    </button>
    <div
      class="min-w-40 rounded-lg border border-divider bg-surface p-1 text-fg shadow-md supports-[position-area:bottom]:inset-auto supports-[position-area:bottom]:m-0 supports-[position-area:bottom]:my-1 supports-[position-area:bottom]:[position-area:bottom_span-left] supports-[position-area:bottom]:[position-try-fallbacks:flip-block,flip-inline,flip-block_flip-inline]"
      popover
      [id]="panelId"
      [attr.style]="'position-anchor: ' + anchor"
      [attr.aria-label]="label"
      (toggle)="open.set($any($event).newState === 'open')"
    >
      <ul>
        @for (language of languages(); track language.code) {
          <li>
            <a
              class="flex min-h-11 items-center gap-3 rounded-md px-3 hover:bg-surface-muted aria-[current]:font-semibold"
              [href]="language.url"
              [lang]="language.code"
              [attr.hreflang]="language.code"
              [attr.aria-current]="language.code === current ? 'true' : null"
            >
              <app-flag class="size-5" [code]="language.code" />
              <span class="mr-auto">{{ language.name }}</span>
              @if (language.code === current) {
                <ng-icon class="text-accent" size="1.25rem" aria-hidden="true" [svg]="checkIcon" />
              }
            </a>
          </li>
        }
      </ul>
    </div>
  `,
})
export class LanguageSwitch {
  private readonly page = inject(CurrentPage).page;
  private readonly id = nextId++;
  protected readonly panelId = `language-${this.id}`;
  protected readonly anchor = `--language-${this.id}`;
  protected readonly label = $localize`:@@layout.language:Lingua`;
  protected readonly checkIcon = lucideCheck;
  protected readonly current = LANG;
  protected readonly open = signal(false);
  protected readonly languages = computed(() => [
    { code: 'it' as const, name: 'Italiano', url: pageUrl('it', this.page()) },
    { code: 'en' as const, name: 'English', url: pageUrl('en', this.page()) },
  ]);
}
