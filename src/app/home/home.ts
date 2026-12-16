import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgIcon } from '@ng-icons/core';
import { lucideMapPin } from '@ng-icons/lucide';
import { COMFORTS } from '../../data/comforts';
import { CONTACTS, MAP_URL } from '../../data/contacts';
import { ROOMS } from '../../data/rooms';
import { VILLA_PHOTOS } from '../../data/villa-photos';
import { Button } from '../button/button';
import { CallButton } from '../contact/call-button';
import { ContactBarLimit } from '../contact/contact-bar-limit';
import { HeroVideo } from './hero-video';
import { HeroWords } from './hero-words';
import { WhatsappButton } from '../contact/whatsapp-button';
import { SECTIONS } from '../pages';
import { PhotoCarousel } from '../photo-carousel/photo-carousel';
import { RoomCarousel } from '../room/room-carousel';

/** See design-system/pages/home.md. */
@Component({
  imports: [
    Button,
    CallButton,
    ContactBarLimit,
    HeroVideo,
    HeroWords,
    NgIcon,
    NgOptimizedImage,
    PhotoCarousel,
    RoomCarousel,
    RouterLink,
    WhatsappButton,
  ],
  selector: 'app-home',
  templateUrl: './home.html',
})
export class Home {
  protected readonly comforts = COMFORTS;
  protected readonly contacts = CONTACTS;
  protected readonly mapUrl = MAP_URL;
  protected readonly pin = lucideMapPin;
  protected readonly rooms = ROOMS;
  protected readonly sections = SECTIONS;
  protected readonly villaPhotos = VILLA_PHOTOS;
}
