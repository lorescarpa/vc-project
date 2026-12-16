import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { ROOMS } from '../data/rooms';
import { App } from './app';
import { appConfig } from './app.config';
import { ContactBarState } from './contact/contact-bar-limit';

describe('App', () => {
  beforeEach(() => {
    // jsdom has neither of these
    vi.stubGlobal(
      'IntersectionObserver',
      class {
        observe() {}
        disconnect() {}
      },
    );
    vi.stubGlobal(
      'ResizeObserver',
      class {
        observe() {}
      },
    );
    vi.stubGlobal('scrollTo', () => {});
    TestBed.configureTestingModule({ providers: appConfig.providers });
  });

  afterEach(() => vi.unstubAllGlobals());

  async function open(url: string): Promise<HTMLElement> {
    const fixture = TestBed.createComponent(App);
    await TestBed.inject(Router).navigateByUrl(url);
    await fixture.whenStable();
    return fixture.nativeElement;
  }

  const text = (root: HTMLElement, selector: string) =>
    root.querySelector(selector)?.textContent?.trim();

  it('shows a card for every room in the home', async () => {
    const page = await open('/');
    const links = [...page.querySelectorAll('app-room-card a')].map((a) => a.getAttribute('href'));

    expect(text(page, 'h1')).toBe('Villa Clori');
    expect(links).toEqual(ROOMS.map((room) => `/camere/${room.id}`));
  });

  it('shows the room with its services, all its photos and the other rooms', async () => {
    const page = await open('/camere/iris');
    const iris = ROOMS.find((room) => room.id === 'iris')!;

    expect(text(page, 'h1')).toBe('Iris');
    const services =
      page.querySelectorAll('app-room-page li').length -
      page.querySelectorAll('app-photo-carousel li').length;
    expect(services).toBe(iris.services.length);
    expect(page.querySelectorAll('app-room-page > div img').length).toBe(iris.photos.length);
    expect(page.querySelectorAll('app-room-mini-card').length).toBe(ROOMS.length - 1);
    expect(text(page, 'main app-whatsapp-button')).toContain('Chiedi di Iris');
  });

  it('keeps the room when changing language', async () => {
    const page = await open('/camere/iris');

    expect(page.querySelector('app-header a[hreflang=en]')?.getAttribute('href')).toBe(
      '/en/rooms/iris',
    );
  });

  it('answers unknown rooms with the not found page', async () => {
    const page = await open('/camere/orchidea');

    expect(text(page, 'h1')).toBe('Pagina non trovata');
  });

  it('shows the contact bar between the main buttons and the contact section', () => {
    const state = TestBed.inject(ContactBarState);
    expect(state.visible()).toBe(false);

    state.pastStart.set(true);
    expect(state.visible()).toBe(true);

    state.reachedEnd.set(true);
    expect(state.visible()).toBe(false);
  });
});
