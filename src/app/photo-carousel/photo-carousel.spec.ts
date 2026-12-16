import { ApplicationRef, Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { VILLA_PHOTOS } from '../../data/villa-photos';
import { PhotoCarousel } from './photo-carousel';

@Component({
  imports: [PhotoCarousel],
  template: `<app-photo-carousel label="Foto della villa" desktop="gallery" [photos]="photos" />`,
})
class Host {
  readonly photos = VILLA_PHOTOS;
}

describe('PhotoCarousel', () => {
  beforeEach(() =>
    // jsdom does not have it
    vi.stubGlobal(
      'ResizeObserver',
      class {
        observe() {}
      },
    ),
  );

  afterEach(() => vi.unstubAllGlobals());

  async function render(): Promise<HTMLElement> {
    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    return fixture.nativeElement;
  }

  it('shows every photo with its text and its own shape', async () => {
    const root = await render();
    const items = [...root.querySelectorAll<HTMLElement>('ul:first-child > li')];

    expect(items.length).toBe(VILLA_PHOTOS.length);
    expect(items.map((item) => item.querySelector('img')?.getAttribute('alt'))).toEqual(
      VILLA_PHOTOS.map((photo) => photo.alt),
    );
    expect(items.at(-1)?.style.aspectRatio).toBe('2048 / 2048');
  });

  it('names the list and counts the photos', async () => {
    const root = await render();

    expect(root.querySelector('ul')?.getAttribute('aria-label')).toBe('Foto della villa');
    expect(root.querySelector('p')?.textContent?.trim()).toBe(`Foto 1 di ${VILLA_PHOTOS.length}`);
  });

  describe('gallery', () => {
    const gallery = (root: HTMLElement) => root.querySelector<HTMLElement>('[role=group]')!;
    const stage = (root: HTMLElement) => gallery(root).querySelector(':scope > div')!;
    const large = (root: HTMLElement) =>
      stage(root).querySelector('img:not([alt=""])')!.getAttribute('alt');
    const thumbnails = (root: HTMLElement) => [
      ...gallery(root).querySelectorAll<HTMLButtonElement>('li button'),
    ];

    it('shows the first photo large, with a thumbnail for every photo', async () => {
      const root = await render();

      expect(large(root)).toBe(VILLA_PHOTOS[0].alt);
      expect(thumbnails(root).length).toBe(VILLA_PHOTOS.length);
      expect(thumbnails(root)[0].getAttribute('aria-current')).toBe('true');
    });

    it('replaces the large photo with the clicked thumbnail', async () => {
      const root = await render();

      thumbnails(root)[3].click();
      await TestBed.inject(ApplicationRef).whenStable();

      expect(large(root)).toBe(VILLA_PHOTOS[3].alt);
      expect(thumbnails(root)[3].getAttribute('aria-current')).toBe('true');
      expect(thumbnails(root)[0].hasAttribute('aria-current')).toBe(false);
    });

    it('keeps the old photo below the new one until the new one has faded in', async () => {
      vi.stubGlobal('matchMedia', () => ({ matches: false }));
      const root = await render();

      thumbnails(root)[2].click();
      await TestBed.inject(ApplicationRef).whenStable();
      expect(stage(root).querySelectorAll('img').length).toBe(2);

      const photo = stage(root).querySelector<HTMLImageElement>('img:not([alt=""])')!;
      photo.dispatchEvent(new Event('load'));
      await TestBed.inject(ApplicationRef).whenStable();
      expect(photo.classList).not.toContain('opacity-0');

      photo.dispatchEvent(new Event('transitionend'));
      await TestBed.inject(ApplicationRef).whenStable();
      expect(stage(root).querySelectorAll('img').length).toBe(1);
    });

    it('moves with the side buttons, from the last photo back to the first', async () => {
      const root = await render();
      const [previous, next] =
        gallery(root).querySelectorAll<HTMLButtonElement>(':scope > div button');

      previous.click();
      await TestBed.inject(ApplicationRef).whenStable();
      expect(large(root)).toBe(VILLA_PHOTOS.at(-1)!.alt);

      next.click();
      await TestBed.inject(ApplicationRef).whenStable();
      expect(large(root)).toBe(VILLA_PHOTOS[0].alt);
      expect(previous.getAttribute('aria-label')).toBe('Foto precedente');
    });
  });
});
