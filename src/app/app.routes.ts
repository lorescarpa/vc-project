import { Routes } from '@angular/router';
import { Home } from './home/home';

export const routes: Routes = [
  {
    path: '',
    component: Home,
    title: $localize`:@@home.title:Villa Clori, bed & breakfast nel Salento`,
  },
];
