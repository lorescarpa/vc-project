import { NgOptimizedImage } from '@angular/common';
import {
  Component,
  ElementRef,
  afterNextRender,
  effect,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { NgIcon } from '@ng-icons/core';
import { lucidePause, lucidePlay } from '@ng-icons/lucide';
import { HeroMotion } from './hero-motion';

/**
 * Hero of the home: the AI animation of the façade, muted and looping, over its first frame. Its
 * pause button also stops the rotating words (see HeroMotion). The
 * frame is the only content in the prerendered page; the video is added in the browser, unless
 * the visitor asks for reduced motion or for saving data. Fills a `relative` parent.
 */
@Component({
  imports: [NgIcon, NgOptimizedImage],
  selector: 'app-hero-video',
  template: `
    <img
      class="object-cover object-[50%_80%]"
      ngSrc="generali/hero-video"
      fill
      sizes="(min-width: 64rem) 50vw, 100vw"
      priority
      alt="La facciata bianca di Villa Clori, con il portico ad archi e il giardino"
      i18n-alt="@@home.hero.photo"
    />
    @if (moving()) {
      <video
        #video
        class="absolute inset-0 size-full object-cover object-[50%_80%]"
        [class.invisible]="!started()"
        src="video/hero.mp4"
        aria-hidden="true"
        muted
        loop
        playsinline
        (playing)="started.set(true); paused.set(false)"
        (pause)="paused.set(true)"
      ></video>
      <button
        type="button"
        class="absolute right-3 bottom-3 grid size-11 place-items-center rounded-full bg-surface text-fg shadow-sm hover:bg-surface-muted"
        [attr.aria-label]="paused() ? playLabel : pauseLabel"
        (click)="toggle()"
      >
        <ng-icon aria-hidden="true" size="1.25em" [svg]="paused() ? playIcon : pauseIcon" />
      </button>
    }
  `,
})
export class HeroVideo {
  protected readonly moving = signal(false);
  private readonly motion = inject(HeroMotion);
  protected readonly started = this.motion.started;
  protected readonly paused = this.motion.paused;
  protected readonly playIcon = lucidePlay;
  protected readonly pauseIcon = lucidePause;
  protected readonly playLabel = $localize`:@@home.hero.play:Riproduci video e animazioni`;
  protected readonly pauseLabel = $localize`:@@home.hero.pause:Metti in pausa video e animazioni`;
  private readonly video = viewChild<ElementRef<HTMLVideoElement>>('video');

  constructor() {
    afterNextRender(() => {
      const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
      const saveData = (navigator as { connection?: { saveData?: boolean } }).connection?.saveData;
      this.moving.set(!reducedMotion && !saveData);
    });
    // The `muted` attribute alone does not mute a video created by script, and browsers only
    // autoplay muted videos
    effect(() => {
      const video = this.video()?.nativeElement;
      if (!video) return;
      video.muted = true;
      Promise.resolve(video.play()).catch(() => this.paused.set(true));
    });
  }

  protected toggle(): void {
    const video = this.video()?.nativeElement;
    if (!video) return;
    if (video.paused) Promise.resolve(video.play()).catch(() => {});
    else video.pause();
  }
}
