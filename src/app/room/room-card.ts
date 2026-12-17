import { NgOptimizedImage } from '@angular/common';
import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Room } from '../../data/rooms';
import { roomPath } from '../pages';
import { Button } from '../button/button';

/**
 * Card of a room in the home, on the colour of its wall. The button at the bottom of the photo opens
 * the room page.
 */
@Component({
  host: { class: 'relative block rounded-2xl p-1', '[style.background-color]': 'room().wall' },
  imports: [NgOptimizedImage, RouterLink, Button],
  selector: 'app-room-card',
  template: `
    @let photo = room().photos[0];
    <div class="flex h-full">
      <div class="py-4 px-2">
        <h3
          class="flex items-start justify-between gap-2 lg:text-2xl lg:leading-[1.2] [writing-mode:vertical-rl]"
        >
          {{ room().name }}
        </h3>
      </div>
      <div class="relative min-w-0 flex-1 overflow-hidden rounded-xl bg-surface-muted">
        <!-- Gives the photo at least a 3:2 height; the photo grows with the card -->
        <div class="aspect-3/2"></div>
        <img
          class="absolute inset-0 size-full object-cover object-bottom"
          sizes="(min-width: 64rem) 22rem, (min-width: 40rem) 45vw, 82vw"
          [ngSrc]="photo.src"
          [width]="photo.width"
          [height]="photo.height"
          [alt]="photo.alt"
        />
        <!-- Blurred and shaded from the top: under the text the shade is 75%, then it fades in 4rem -->
        <div
          class="absolute inset-x-0 top-0 px-3 pt-3 pb-16 text-canvas [background:linear-gradient(to_bottom,color-mix(in_srgb,var(--color-dark)_90%,transparent)_calc(100%-6rem),transparent)]"
        >
          <div
            class="absolute inset-0 backdrop-blur-md mask-[linear-gradient(to_top,transparent,black_6rem)]"
          ></div>
          <p class="relative">
            <span class="todo" i18n="@@todo.roomType">Da fornire: tipologia</span>
          </p>
          <p class="relative mt-1">{{ room().summary }}</p>
        </div>
        <div class="absolute inset-x-0 bottom-0 p-3">
          <a
            appButton
            variant="wall"
            class="w-full shadow-md"
            [style.background-color]="room().wall"
            [style.outline-color]="room().wall"
            [routerLink]="'/' + path(room())"
          >
            <span i18n="@@room.card.more">Info</span>
            <span class="sr-only">{{ ' ' + room().name }}</span>
          </a>
        </div>
      </div>
    </div>
  `,
})
export class RoomCard {
  readonly room = input.required<Room>();
  protected readonly path = roomPath;
}
