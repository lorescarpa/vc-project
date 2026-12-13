import { NgOptimizedImage } from '@angular/common';
import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Room } from '../../data/rooms';
import { roomPath } from '../pages';

/** Small link to another room, with photo and name: a row on phones, a card from `sm`. */
@Component({
  host: {
    class: 'relative flex min-h-18 items-center rounded-lg sm:block',
    '[style.background-color]': 'room().wall',
  },
  imports: [NgOptimizedImage, RouterLink],
  selector: 'app-room-mini-card',
  template: `
    @let photo = room().photos[0];
    <div
      class="relative min-h-18 w-26 shrink-0 self-stretch overflow-hidden rounded-l-lg bg-surface-muted sm:aspect-3/2 sm:min-h-0 sm:w-full sm:rounded-t-lg sm:rounded-b-none"
    >
      <img
        fill
        class="object-cover"
        sizes="(min-width: 75rem) 11rem, (min-width: 40rem) 33vw, 7rem"
        [ngSrc]="photo.src"
        [alt]="photo.alt"
      />
    </div>
    <h3 class="p-3 sm:px-2 lg:text-2xl lg:leading-[1.2]">
      <a class="card-link" [routerLink]="'/' + path(room())">{{ room().name }}</a>
    </h3>
  `,
})
export class RoomMiniCard {
  readonly room = input.required<Room>();
  protected readonly path = roomPath;
}
