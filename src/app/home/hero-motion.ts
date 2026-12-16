import { Injectable, signal } from '@angular/core';

/**
 * What moves in the hero: the video and the rotating words. One pause button stops both, as
 * WCAG 2.2.2 asks for anything that moves by itself for more than 5 seconds.
 */
@Injectable({ providedIn: 'root' })
export class HeroMotion {
  /** The video has started: false with reduced motion or saving data, so nothing moves. */
  readonly started = signal(false);
  readonly paused = signal(true);
}
