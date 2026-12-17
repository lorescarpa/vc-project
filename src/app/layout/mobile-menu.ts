import {
  Component,
  DOCUMENT,
  DestroyRef,
  ElementRef,
  afterNextRender,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  IsActiveMatchOptions,
  NavigationStart,
  Router,
  RouterLink,
  RouterLinkActive,
} from '@angular/router';
import { NgIcon } from '@ng-icons/core';
import { lucideMenu, lucideX } from '@ng-icons/lucide';
import { filter } from 'rxjs';
import { CallButton } from '../contact/call-button';
import { WhatsappButton } from '../contact/whatsapp-button';
import { LanguageSwitch } from './language-switch';
import { SITE_LINKS } from './site-links';

/**
 * Full-screen menu of phones and tablets. A modal <dialog> keeps the focus inside, closes with Esc
 * and hides the page from screen readers while it is open.
 */
@Component({
  host: { class: 'contents' },
  imports: [CallButton, LanguageSwitch, NgIcon, RouterLink, RouterLinkActive, WhatsappButton],
  selector: 'app-mobile-menu',
  styles: `
    dialog {
      opacity: 0;
      transition:
        opacity 200ms ease-out,
        display 200ms allow-discrete,
        overlay 200ms allow-discrete;
    }
    dialog[open] {
      opacity: 1;
    }
    @starting-style {
      dialog[open] {
        opacity: 0;
      }
    }
    @media (prefers-reduced-motion: reduce) {
      dialog {
        transition: none;
      }
    }
  `,
  template: `
    <button
      type="button"
      class="-mr-2 grid size-11 place-items-center lg:hidden"
      aria-haspopup="dialog"
      aria-label="Apri il menu"
      i18n-aria-label="@@menu.open"
      [attr.aria-expanded]="open()"
      (click)="show()"
    >
      <ng-icon size="1.75rem" aria-hidden="true" [svg]="menuIcon" />
    </button>

    <dialog
      #dialog
      class="m-0 h-dvh max-h-none w-full max-w-none bg-canvas p-0 text-fg backdrop:bg-transparent"
      aria-label="Menu"
      i18n-aria-label="@@menu.label"
      (close)="closed()"
    >
      <div class="flex min-h-full flex-col">
        <div
          class="mx-auto flex h-(--header) w-full max-w-6xl shrink-0 items-center gap-2 border-b border-divider px-4 sm:gap-4 sm:px-6"
        >
          <a routerLink="/" class="mr-auto flex min-h-11 items-center gap-2" (click)="close()">
            <img src="logo/logo.png" width="37" height="40" alt="" />
            <span class="font-heading text-2xl leading-none whitespace-nowrap uppercase"
              >Villa Clori</span
            >
          </a>
          <app-language-switch />
          <button
            type="button"
            class="-mr-2 grid size-11 place-items-center"
            aria-label="Chiudi il menu"
            i18n-aria-label="@@menu.close"
            (click)="close()"
          >
            <ng-icon size="1.75rem" aria-hidden="true" [svg]="closeIcon" />
          </button>
        </div>

        <nav
          class="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6"
          aria-label="Sezioni"
          i18n-aria-label="@@layout.nav"
        >
          <ul>
            @for (link of links; track link.label) {
              <li>
                <a
                  class="flex min-h-13 items-center font-heading text-[1.75rem] leading-tight uppercase underline-offset-4 hover:underline"
                  routerLinkActive
                  ariaCurrentWhenActive="page"
                  [routerLinkActiveOptions]="activeWhen"
                  [routerLink]="link.route"
                  [fragment]="link.fragment"
                  (click)="close()"
                  >{{ link.label }}</a
                >
              </li>
            }
          </ul>
        </nav>

        <div
          class="mx-auto mt-auto grid w-full max-w-6xl gap-3 px-4 pb-[calc(1.5rem+env(safe-area-inset-bottom))] sm:px-6"
        >
          <app-whatsapp-button />
          <app-call-button />
        </div>
      </div>
    </dialog>
  `,
})
export class MobileMenu {
  private readonly document = inject(DOCUMENT);
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  protected readonly open = signal(false);
  protected readonly links = SITE_LINKS;
  /** A section link is current only after following it, not on the whole home. */
  protected readonly activeWhen: IsActiveMatchOptions = {
    paths: 'exact',
    fragment: 'exact',
    queryParams: 'ignored',
    matrixParams: 'ignored',
  };
  protected readonly menuIcon = lucideMenu;
  protected readonly closeIcon = lucideX;

  constructor() {
    // The back button, or any other navigation, closes the menu
    inject(Router)
      .events.pipe(
        filter((event) => event instanceof NavigationStart),
        takeUntilDestroyed(),
      )
      .subscribe(() => this.close());

    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      // From lg the header shows the links, so a menu left open would cover them for nothing
      const desktop = this.document.defaultView?.matchMedia('(min-width: 64rem)');
      const onChange = (event: MediaQueryListEvent) => event.matches && this.close();
      desktop?.addEventListener('change', onChange);
      destroyRef.onDestroy(() => desktop?.removeEventListener('change', onChange));
    });
  }

  protected show(): void {
    this.dialog().nativeElement.showModal();
    this.open.set(true);
    // The page behind must not scroll while the menu covers it
    this.document.documentElement.classList.add('overflow-hidden');
  }

  protected close(): void {
    // Also runs on every navigation, even on the server where dialogs cannot close
    const dialog = this.dialog().nativeElement;
    if (dialog.open) dialog.close();
  }

  /** Runs however the menu closes: button, link, Esc or navigation. */
  protected closed(): void {
    this.open.set(false);
    this.document.documentElement.classList.remove('overflow-hidden');
  }
}
