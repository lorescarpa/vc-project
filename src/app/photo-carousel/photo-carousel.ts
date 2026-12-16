import { NgOptimizedImage } from '@angular/common';
import {
  Component,
  ElementRef,
  afterNextRender,
  computed,
  input,
  signal,
  viewChild,
} from '@angular/core';
import { NgIcon } from '@ng-icons/core';
import { lucideChevronLeft, lucideChevronRight } from '@ng-icons/lucide';
import { Photo } from '../../data/rooms';

/**
 * Up to `lg:`, a Material Design 3 "hero" carousel: one large photo, with a strip of the next one
 * at the end. Photos keep their shape: all of the same height, so vertical ones are narrower. From
 * `lg:`, either the whole photos in 2 or 3 columns, or a gallery: one large photo with buttons on
 * its sides and the thumbnails of all of them below. Must sit inside the `px-4 sm:px-6` page
 * container.
 */
@Component({
  host: { class: 'block @container' },
  imports: [NgIcon, NgOptimizedImage],
  selector: 'app-photo-carousel',
  template: `
    <!-- Focusable only while it scrolls, so the arrow keys can move it -->
    <ul
      #track
      class="-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-2 overflow-x-auto px-4 motion-safe:scroll-smooth pointer-coarse:[scrollbar-width:none] sm:-mx-6 sm:scroll-px-6 sm:px-6 lg:m-0 lg:block lg:gap-4 lg:overflow-visible lg:p-0"
      [class.lg:hidden]="desktop() === 'gallery'"
      [class.lg:columns-2]="columns() === 2"
      [class.lg:columns-3]="columns() === 3"
      [attr.tabindex]="scrolls() ? 0 : null"
      [attr.aria-label]="label()"
      (scroll)="update()"
    >
      @for (photo of photos(); track photo.src) {
        <!-- Height: the width of a horizontal photo, the container minus the 3rem strip, at 3:2 -->
        <li
          class="relative h-[calc((100cqw-3rem)*2/3)] shrink-0 snap-start overflow-hidden rounded-lg bg-surface-muted lg:mb-4 lg:h-auto lg:w-full lg:break-inside-avoid"
          [style.aspect-ratio]="photo.width + ' / ' + photo.height"
        >
          <img class="object-cover" fill [sizes]="sizes()" [ngSrc]="photo.src" [alt]="photo.alt" />
        </li>
      }
    </ul>
    <p class="mt-3 text-sm tabular-nums lg:hidden" aria-live="polite">
      <ng-container i18n="@@photos.counter"
        >Foto {{ current() }} di {{ photos().length }}</ng-container
      >
    </p>

    @if (desktop() === 'gallery') {
      @let photo = photos()[selected()];
      <div
        class="hidden lg:block"
        role="group"
        [attr.aria-label]="label()"
        (keydown.arrowleft)="show(selected() - 1)"
        (keydown.arrowright)="show(selected() + 1)"
      >
        <div
          class="relative mx-auto aspect-3/2 w-[min(100%,calc((100svh-var(--header)-10rem)*3/2))] overflow-hidden rounded-lg bg-surface-muted"
        >
          <!-- 3:2, narrower on low screens so that the thumbnails stay in view -->
          <!-- Cross-fade: the old photo stays below until the new one has loaded and faded in -->
          @if (previous(); as old) {
            @for (shown of [old]; track shown.src) {
              <img
                class="object-contain"
                fill
                sizes="(min-width: 72rem) 69rem, 100vw"
                alt=""
                [ngSrc]="shown.src"
              />
            }
          }
          <!-- A new element for each photo: NgOptimizedImage does not follow a changing ngSrc -->
          @for (current of [photo]; track current.src) {
            <img
              class="object-contain motion-safe:transition-opacity motion-safe:duration-300"
              fill
              sizes="(min-width: 72rem) 69rem, 100vw"
              [class.opacity-0]="fading()"
              [ngSrc]="current.src"
              [alt]="current.alt"
              (load)="reveal()"
              (transitionend)="previous.set(null)"
            />
          }
          <button
            type="button"
            class="absolute top-1/2 left-4 z-1 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-surface text-fg shadow-sm hover:bg-surface-muted"
            aria-label="Foto precedente"
            i18n-aria-label="@@photos.previous"
            (click)="show(selected() - 1)"
          >
            <ng-icon aria-hidden="true" size="1.5rem" [svg]="previousIcon" />
          </button>
          <button
            type="button"
            class="absolute top-1/2 right-4 z-1 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-surface text-fg shadow-sm hover:bg-surface-muted"
            aria-label="Foto successiva"
            i18n-aria-label="@@photos.next"
            (click)="show(selected() + 1)"
          >
            <ng-icon aria-hidden="true" size="1.5rem" [svg]="nextIcon" />
          </button>
        </div>
        <p class="mt-3 text-sm tabular-nums" aria-live="polite">
          <ng-container i18n="@@photos.counter"
            >Foto {{ selected() + 1 }} di {{ photos().length }}</ng-container
          >
        </p>
        <!-- The button is named by its photo: screen readers hear the description -->
        <ul class="mt-3 grid gap-3" [style.grid-template-columns]="thumbnailColumns()">
          @for (thumbnail of photos(); track thumbnail.src; let index = $index) {
            <li>
              <button
                type="button"
                class="relative block aspect-3/2 w-full overflow-hidden rounded-lg bg-surface-muted transition-opacity"
                [class.opacity-70]="index !== selected()"
                [class.hover:opacity-100]="index !== selected()"
                [class.outline-2]="index === selected()"
                [class.outline-offset-2]="index === selected()"
                [class.outline-primary]="index === selected()"
                [attr.aria-current]="index === selected() ? 'true' : null"
                (click)="show(index)"
              >
                <img
                  class="object-cover"
                  fill
                  sizes="10rem"
                  [ngSrc]="thumbnail.src"
                  [alt]="thumbnail.alt"
                />
              </button>
            </li>
          }
        </ul>
      </div>
    }
  `,
})
export class PhotoCarousel {
  readonly photos = input.required<Photo[]>();
  /** Names the list for screen readers, e.g. "Foto di Iris". */
  readonly label = input.required<string>();
  /** Columns from `lg:`. */
  readonly columns = input<2 | 3>(2);
  /** Layout from `lg:`: the photos in columns, or the gallery with thumbnails. */
  readonly desktop = input<'columns' | 'gallery'>('columns');

  protected readonly selected = signal(0);
  /** The photo shown before the last change, kept below the new one while it fades in. */
  protected readonly previous = signal<Photo | null>(null);
  protected readonly fading = signal(false);
  protected readonly previousIcon = lucideChevronLeft;
  protected readonly nextIcon = lucideChevronRight;
  protected readonly thumbnailColumns = computed(
    () => `repeat(${this.photos().length}, minmax(0, 1fr))`,
  );

  protected readonly current = signal(1);
  protected readonly scrolls = signal(false);
  protected readonly sizes = computed(
    () => `(min-width: 72rem) ${this.columns() === 3 ? 22 : 34}rem, (min-width: 64rem) 50vw, 90vw`,
  );
  private readonly track = viewChild.required<ElementRef<HTMLElement>>('track');

  constructor() {
    afterNextRender(() => {
      this.update();
      new ResizeObserver(() => this.update()).observe(this.track().nativeElement);
    });
  }

  /** Shows a photo in the gallery; past the last one it starts again from the first. */
  protected show(index: number): void {
    const count = this.photos().length;
    const next = (index + count) % count;
    if (next === this.selected()) return;
    this.previous.set(this.photos()[this.selected()]);
    this.fading.set(true);
    this.selected.set(next);
  }

  /** The new photo has loaded: fades it in, or just shows it when the visitor asks for no motion. */
  protected reveal(): void {
    if (!this.fading()) return;
    this.fading.set(false);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) this.previous.set(null);
  }

  /** The current photo is the one closest to the start of the visible part, or the last one at the end. */
  protected update(): void {
    const track = this.track().nativeElement;
    this.scrolls.set(track.scrollWidth > track.clientWidth + 1);
    const start =
      track.getBoundingClientRect().left + parseFloat(getComputedStyle(track).paddingLeft);
    const distances = [...track.children].map((item) =>
      Math.abs(item.getBoundingClientRect().left - start),
    );
    // At the end the last photos are all visible, even if the last one does not reach the start
    const atEnd = this.scrolls() && track.scrollLeft + track.clientWidth >= track.scrollWidth - 1;
    this.current.set(atEnd ? distances.length : distances.indexOf(Math.min(...distances)) + 1);
  }
}
