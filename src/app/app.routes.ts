import { Routes } from '@angular/router';
import { ROOMS } from '../data/rooms';
import { Home } from './home/home';
import { InfoPage } from './info/info-page';
import { NotFound } from './not-found/not-found';
import { INFO_ROUTE, PRIVACY_ROUTE, roomPath } from './pages';
import { PrivacyPage } from './privacy/privacy-page';
import { RoomPage } from './room/room-page';

const notFoundTitle = $localize`:@@notFound.browserTitle:Pagina non trovata, Villa Clori`;

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    component: Home,
    data: { home: true },
    title: $localize`:@@home.title:Villa Clori, bed & breakfast nel Salento`,
  },
  // One route per room, so all of them are prerendered and unknown names are "not found"
  ...ROOMS.map((room) => ({
    path: roomPath(room),
    component: RoomPage,
    data: { room },
    title: `${room.name}, Villa Clori`,
  })),
  {
    path: INFO_ROUTE,
    component: InfoPage,
    data: { page: 'info' },
    title: $localize`:@@info.browserTitle:Informazioni, Villa Clori`,
  },
  {
    path: PRIVACY_ROUTE,
    component: PrivacyPage,
    data: { page: 'privacy' },
    title: $localize`:@@privacy.browserTitle:Privacy, Villa Clori`,
  },
  // Prerendered, for the hosting to serve on unknown addresses
  { path: '404', component: NotFound, title: notFoundTitle },
  { path: '**', component: NotFound, title: notFoundTitle },
];
