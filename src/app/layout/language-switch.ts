import { Component, computed, inject } from '@angular/core';
import { CurrentPage } from '../current-page';
import { LANG, pageUrl } from '../pages';

/** Each language is a separate build, so these are ordinary links and not router links. */
@Component({
  host: { class: 'flex gap-2', role: 'group', 'aria-label': $localize`:@@layout.language:Lingua` },
  selector: 'app-language-switch',
  template: `
    @for (language of languages(); track language.code) {
      <a
        class="grid min-h-11 min-w-11 place-items-center underline-offset-4 hover:underline aria-[current]:font-semibold aria-[current]:underline aria-[current]:decoration-2"
        [href]="language.url"
        [lang]="language.code"
        [attr.hreflang]="language.code"
        [attr.aria-label]="language.name"
        [attr.aria-current]="language.code === current ? 'true' : null"
        >{{ language.code.toUpperCase() }}</a
      >
    }
  `,
})
export class LanguageSwitch {
  private readonly page = inject(CurrentPage).page;
  protected readonly current = LANG;
  protected readonly languages = computed(() => [
    { code: 'it', name: 'IT, italiano', url: pageUrl('it', this.page()) },
    { code: 'en', name: 'EN, English', url: pageUrl('en', this.page()) },
  ]);
}
