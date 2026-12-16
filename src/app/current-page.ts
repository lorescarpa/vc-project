import { Injectable, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { filter, map } from 'rxjs';
import { Room } from '../data/rooms';

/** Tells the parts shared by all pages (header, footer, contact bar) which page is open. */
@Injectable({ providedIn: 'root' })
export class CurrentPage {
  private readonly router = inject(Router);

  /** The open room, or null on the other pages. */
  readonly room = toSignal(
    this.router.events.pipe(
      filter((event) => event instanceof NavigationEnd),
      map(() => this.findRoom()),
    ),
    { initialValue: this.findRoom() },
  );

  /** True on the home page. */
  readonly isHome = toSignal(
    this.router.events.pipe(
      filter((event) => event instanceof NavigationEnd),
      map(() => this.data()['home'] === true),
    ),
    { initialValue: this.data()['home'] === true },
  );

  private findRoom(): Room | null {
    return this.data()['room'] ?? null;
  }

  private data() {
    return this.router.routerState.snapshot.root.firstChild?.data ?? {};
  }
}
