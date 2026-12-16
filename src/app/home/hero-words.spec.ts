import { ApplicationRef } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { HeroMotion } from './hero-motion';
import { HeroWords } from './hero-words';

describe('HeroWords', () => {
  async function render(): Promise<HTMLElement> {
    const fixture = TestBed.createComponent(HeroWords);
    await fixture.whenStable();
    return fixture.nativeElement;
  }

  const words = (root: HTMLElement) => [
    ...root.querySelectorAll<HTMLElement>('[aria-hidden] > span'),
  ];

  it('gives screen readers one sentence instead of the moving words', async () => {
    const root = await render();

    expect(root.querySelector('.sr-only')?.textContent).toBe('Competenza, comfort e ospitalità');
    expect(words(root).map((word) => word.textContent)).toEqual([
      'Competenza',
      'Comfort',
      'Ospitalità',
    ]);
  });

  it('shows only the first word while the video does not move', async () => {
    const root = await render();

    expect(words(root).map((word) => word.classList.contains('invisible'))).toEqual([
      false,
      true,
      true,
    ]);
    expect(words(root).some((word) => word.classList.contains('word'))).toBe(false);
  });

  it('moves with the video and stops with its pause button', async () => {
    const motion = TestBed.inject(HeroMotion);
    motion.started.set(true);
    motion.paused.set(false);
    const root = await render();

    expect(words(root).every((word) => word.classList.contains('word'))).toBe(true);
    expect(words(root)[0].style.animationPlayState).toBe('running');

    motion.paused.set(true);
    await TestBed.inject(ApplicationRef).whenStable();
    expect(words(root)[0].style.animationPlayState).toBe('paused');
  });
});
