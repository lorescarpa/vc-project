import { TestBed } from '@angular/core/testing';
import { HeroVideo } from './hero-video';

describe('HeroVideo', () => {
  function stubMedia(reducedMotion: boolean) {
    vi.stubGlobal('matchMedia', (query: string) => ({
      matches: reducedMotion && query.includes('reduce'),
    }));
    // jsdom cannot play videos
    HTMLMediaElement.prototype.play = vi.fn(() => Promise.resolve());
    HTMLMediaElement.prototype.pause = vi.fn();
  }

  afterEach(() => vi.unstubAllGlobals());

  async function render(): Promise<HTMLElement> {
    const fixture = TestBed.createComponent(HeroVideo);
    await fixture.whenStable();
    return fixture.nativeElement;
  }

  it('plays the video muted, hidden from screen readers, with a pause button', async () => {
    stubMedia(false);
    const root = await render();
    const video = root.querySelector('video')!;

    expect(video.muted).toBe(true);
    expect(video.getAttribute('aria-hidden')).toBe('true');
    expect(video.play).toHaveBeenCalled();
    expect(root.querySelector('button')).toBeTruthy();
  });

  it('keeps only the first frame when the visitor asks for reduced motion', async () => {
    stubMedia(true);
    const root = await render();

    expect(root.querySelector('img')?.getAttribute('alt')).toContain('Villa Clori');
    expect(root.querySelector('video')).toBeNull();
    expect(root.querySelector('button')).toBeNull();
  });
});
