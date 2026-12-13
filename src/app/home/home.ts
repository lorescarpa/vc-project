import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideMapPin } from '@ng-icons/lucide';

/** Placeholder that exercises tokens, fonts, icons, photos and translations. See design-system/pages/home.md. */
@Component({
  imports: [NgIcon, NgOptimizedImage],
  providers: [provideIcons({ lucideMapPin })],
  selector: 'app-home',
  templateUrl: './home.html',
})
export class Home {}
