import { NgOptimizedImage } from '@angular/common';
import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgIcon } from '@ng-icons/core';
import { lucideArrowRight } from '@ng-icons/lucide';
import { Room } from '../../data/rooms';
import { roomPath } from '../pages';

/** Card of a room in the home, on the colour of its wall. The whole card opens the room page. */
@Component({
  host: { class: 'relative block rounded-lg', '[style.background-color]': 'room().wall' },
  imports: [NgIcon, NgOptimizedImage, RouterLink],
  selector: 'app-room-card',
  template: `
    @let photo = room().photos[0];
    <img
      class="aspect-3/2 h-auto w-full rounded-t-lg bg-surface-muted object-cover"
      sizes="(min-width: 64rem) 22rem, (min-width: 40rem) 50vw, 100vw"
      [ngSrc]="photo.src"
      [width]="photo.width"
      [height]="photo.height"
      [alt]="photo.alt"
    />
    <div class="p-4">
      <h3 class="flex items-start justify-between gap-2 lg:text-2xl lg:leading-[1.2]">
        <a class="card-link" [routerLink]="'/' + path(room())">{{ room().name }}</a>
        <ng-icon class="mt-px" size="1.25em" aria-hidden="true" [svg]="arrow" />
      </h3>
      <!-- <p class="mt-2"><span class="todo" i18n="@@todo.roomType">Da fornire: tipologia</span></p> -->
      <p class="mt-2">{{ room().summary }}</p>
    </div>
  `,
})
export class RoomCard {
  readonly room = input.required<Room>();
  protected readonly arrow = lucideArrowRight;
  protected readonly path = roomPath;
}
