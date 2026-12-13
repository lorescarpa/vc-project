import {
  DestroyRef,
  Directive,
  ElementRef,
  Injectable,
  afterNextRender,
  computed,
  inject,
  input,
  signal,
} from '@angular/core';

/** Decides when the contact bar is shown: after the page's main buttons, until the contact section. */
@Injectable({ providedIn: 'root' })
export class ContactBarState {
  readonly pastStart = signal(false);
  readonly reachedEnd = signal(false);
  readonly visible = computed(() => this.pastStart() && !this.reachedEnd());
}

/** Marks the element after which the bar appears (`start`) or where it goes away (`end`). */
@Directive({ selector: '[appContactBarLimit]' })
export class ContactBarLimit {
  readonly limit = input.required<'start' | 'end'>({ alias: 'appContactBarLimit' });

  private readonly state = inject(ContactBarState);
  private readonly element: HTMLElement = inject(ElementRef).nativeElement;
  private observer?: IntersectionObserver;

  constructor() {
    afterNextRender(() => this.observe());
    inject(DestroyRef).onDestroy(() => {
      this.observer?.disconnect();
      (this.limit() === 'start' ? this.state.pastStart : this.state.reachedEnd).set(false);
    });
  }

  private observe(): void {
    // The huge margins count what is still below the screen (start) or already above it (end)
    // as visible, so no change is missed when the page jumps
    const isStart = this.limit() === 'start';
    const rootMargin = isStart ? '-64px 0px 100000px 0px' : '100000px 0px 0px 0px';
    this.observer = new IntersectionObserver(
      ([entry]) => {
        if (isStart) this.state.pastStart.set(!entry.isIntersecting);
        else this.state.reachedEnd.set(entry.isIntersecting);
      },
      { rootMargin },
    );
    this.observer.observe(this.element);
  }
}
