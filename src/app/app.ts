import { DOCUMENT, ViewportScroller } from '@angular/common';
import { Component, Injector, afterNextRender, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Meta } from '@angular/platform-browser';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { distinctUntilChanged, filter, map } from 'rxjs';
import { ContactBar } from './contact/contact-bar';
import { CurrentPage } from './current-page';
import { Footer } from './layout/footer';
import { Header } from './layout/header';

@Component({
  host: {
    // Leaves room for the contact bar below the footer
    class: 'block pb-[calc(4rem+1px+env(safe-area-inset-bottom))] lg:pb-0',
  },
  imports: [ContactBar, Footer, Header, RouterOutlet],
  selector: 'app-root',
  template: `
    <app-header />
    <main id="main" tabindex="-1" class="outline-none"><router-outlet /></main>
    <app-footer />
    <app-contact-bar />
  `,
})
export class App {
  private readonly document = inject(DOCUMENT);
  private readonly injector = inject(Injector);
  private readonly meta = inject(Meta);
  private readonly page = inject(CurrentPage);
  private readonly router = inject(Router);
  private readonly scroller = inject(ViewportScroller);

  constructor() {
    // Sections must stop below the fixed header
    this.scroller.setOffset(() => [
      0,
      this.document.querySelector('app-header')?.getBoundingClientRect().height ?? 0,
    ]);

    this.router.events
      .pipe(
        filter((event) => event instanceof NavigationEnd),
        map((event) => event.urlAfterRedirects.split('#')[0]),
        distinctUntilChanged(),
        map((_path, index) => index === 0),
        takeUntilDestroyed(),
      )
      .subscribe((isFirstPage) => this.onPageChange(isFirstPage));
  }

  private onPageChange(isFirstPage: boolean): void {
    this.meta.updateTag({ name: 'description', content: this.description() });

    if (isFirstPage) {
      afterNextRender(() => this.scrollToInitialSection(), { injector: this.injector });
    } else {
      // Screen readers and keyboards start from the new page, not from the link just followed
      this.document.getElementById('main')?.focus({ preventScroll: true });
    }
  }

  private description(): string {
    const room = this.page.room();
    if (room) return room.description;
    switch (this.page.namedPage()) {
      case 'info':
        return $localize`:@@info.description:Orari di arrivo e partenza, colazione, piscina, animali, parcheggio e cosa c’è intorno a Villa Clori, a Salice Salentino.`;
      case 'privacy':
        return $localize`:@@privacy.description:Quali dati personali tratta Villa Clori quando visiti il sito o ci contatti, e quali sono i tuoi diritti.`;
    }
    return $localize`:@@home.description:Bed & breakfast di charme a Salice Salentino, nel Salento: sette camere, colazione inclusa, giardino e piscina.`;
  }

  /** Angular leaves the first jump to a #section to the browser, but its own start-up cancels it. */
  private scrollToInitialSection(): void {
    const section = this.router.routerState.snapshot.root.fragment;
    if (section && this.scroller.getScrollPosition()[1] === 0) {
      this.scroller.scrollToAnchor(section);
    }
  }
}
