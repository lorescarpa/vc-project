import { NgOptimizedImage } from '@angular/common';
import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Room } from '../../data/rooms';
import { Button } from '../button/button';
import { roomPath } from '../pages';

/**
 * Card of a room in the home: photo, with the name beside it on the colour of the wall. The link
 * covers the whole card, so nothing between it and the host can be `relative`.
 */
@Component({
  host: {
    class: 'relative isolate flex flex-row-reverse rounded-lg',
    '[style.background-color]': 'room().wall',
  },
  imports: [Button, NgOptimizedImage, RouterLink],
  selector: 'app-room-card',
  template: `
    @let photo = room().photos[0];
    <div class="p-4">
      <h3 class="[writing-mode:vertical-lr] lg:text-2xl lg:leading-[1.2]">{{ room().name }}</h3>
      <!-- <p class="mt-2"><span class="todo" i18n="@@todo.roomType">Da fornire: tipologia</span></p> -->
    </div>
    <div class="grid min-h-80 flex-1">
      <div class="relative col-start-1 row-start-1 overflow-hidden rounded-l-lg bg-surface-muted">
        <img
          fill
          class="object-cover"
          sizes="(min-width: 64rem) 22rem, (min-width: 40rem) 50vw, 100vw"
          [ngSrc]="photo.src"
          [alt]="photo.alt"
        />
      </div>
      <div class="z-1 col-start-1 row-start-1 flex flex-col justify-end gap-3 p-4">
        <p class="rounded-lg bg-surface px-4 py-2">{{ room().summary }}</p>
        <a
          appButton
          class="card-link w-full"
          i18n="@@home.roomCard.button"
          [routerLink]="'/' + path(room())"
          >Scopri di più<span class="sr-only"> su {{ room().name }}</span></a
        >
      </div>
    </div>
  `,
})
export class RoomCard {
  readonly room = input.required<Room>();
  protected readonly path = roomPath;
}
