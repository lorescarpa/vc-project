import { NgOptimizedImage } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgIcon } from '@ng-icons/core';
import { lucideArrowLeft } from '@ng-icons/lucide';
import { ROOMS, Room } from '../../data/rooms';
import { CallButton } from '../contact/call-button';
import { ContactBarLimit } from '../contact/contact-bar-limit';
import { WhatsappButton } from '../contact/whatsapp-button';
import { SECTIONS } from '../pages';
import { PhotoCarousel } from '../photo-carousel/photo-carousel';
import { RoomMiniCard } from './room-mini-card';

/** See design-system/pages/camera.md. */
@Component({
  imports: [
    CallButton,
    ContactBarLimit,
    NgIcon,
    NgOptimizedImage,
    PhotoCarousel,
    RoomMiniCard,
    RouterLink,
    WhatsappButton,
  ],
  selector: 'app-room-page',
  templateUrl: './room-page.html',
})
export class RoomPage {
  /** Comes from the route data. */
  readonly room = input.required<Room>();

  protected readonly arrow = lucideArrowLeft;
  protected readonly sections = SECTIONS;
  protected readonly mainPhoto = computed(() => this.room().photos[0]);
  protected readonly morePhotos = computed(() => this.room().photos.slice(1));
  protected readonly photosLabel = computed(
    () => $localize`:@@room.photosLabel:Foto di ${this.room().name}:room:`,
  );
  protected readonly otherRooms = computed(() => ROOMS.filter((room) => room !== this.room()));

  /** Three horizontal photos would leave a hole in two columns. */
  protected readonly threeColumns = computed(() => {
    const photos = this.morePhotos();
    return photos.length === 3 && photos.every((photo) => photo.width > photo.height);
  });
}
