import { Component, inject } from '@angular/core';
import { HeroMotion } from './hero-motion';

/**
 * Three words that take turns, looking like an `h2`. Screen readers hear them once, as a sentence.
 * They move only while the hero video plays, and stop with its pause button; otherwise the first
 * one stays.
 */
@Component({
  host: { class: 'block font-heading text-[2rem] leading-[1.1] uppercase lg:text-[3rem]' },
  selector: 'app-hero-words',
  styles: `
    .word {
      animation: hero-word 7.5s ease-in-out infinite backwards;
    }
    /* Each word is shown for a third of the loop: in, still, out */
    @keyframes hero-word {
      0% {
        opacity: 0;
        transform: translateY(-0.4em);
      }
      4%,
      29% {
        opacity: 1;
        transform: none;
      }
      33.3%,
      100% {
        opacity: 0;
        transform: translateY(0.4em);
      }
    }
  `,
  template: `
    <span class="sr-only" i18n="@@home.hero.words">Competenza, comfort e ospitalità</span>
    <!-- Stacked in one cell, so the longest word sets the size and nothing below moves -->
    <span class="grid" aria-hidden="true">
      @for (word of words; track word; let index = $index) {
        <span
          class="col-start-1 row-start-1"
          [class.word]="motion.started()"
          [class.invisible]="!motion.started() && index > 0"
          [style.animation-delay.s]="index * 2.5"
          [style.animation-play-state]="motion.paused() ? 'paused' : 'running'"
          >{{ word }}</span
        >
      }
    </span>
  `,
})
export class HeroWords {
  protected readonly motion = inject(HeroMotion);
  protected readonly words = [
    $localize`:@@home.hero.word1:Competenza`,
    $localize`:@@home.hero.word2:Comfort`,
    $localize`:@@home.hero.word3:Ospitalità`,
  ];
}
