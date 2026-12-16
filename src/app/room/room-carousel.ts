import { Component, input } from '@angular/core';
import { Room } from '../../data/rooms';
import { RoomCard } from './room-card';

/**
 * Up to `lg:`, a Material Design 3 "uncontained" carousel: cards of the same width that scroll
 * sideways, with the next one peeking in. From `lg:`, a grid with all the rooms: 3 + 4.
 */
@Component({
  host: { class: 'block' },
  imports: [RoomCard],
  selector: 'app-room-carousel',
  template: `
    <!-- py-2 keeps the focus outline of the cards inside the scrolling area -->
    <ul
      class="-mx-4 -my-2 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 py-2 motion-safe:scroll-smooth pointer-coarse:[scrollbar-width:none] sm:-mx-6 sm:scroll-px-6 sm:gap-6 sm:px-6 lg:m-0 lg:grid lg:grid-cols-12 lg:overflow-visible lg:p-0 lg:[&>:nth-child(-n+3)]:col-span-4 lg:[&>:nth-child(n+4)]:col-span-3"
    >
      @for (room of rooms(); track room.id) {
        <li class="flex w-[82%] shrink-0 snap-start sm:w-[45%] lg:w-auto">
          <app-room-card class="flex-1" [room]="room" />
        </li>
      }
    </ul>
  `,
})
export class RoomCarousel {
  readonly rooms = input.required<Room[]>();
}
