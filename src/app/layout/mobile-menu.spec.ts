import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { MobileMenu } from './mobile-menu';

describe('MobileMenu', () => {
  beforeEach(() => {
    // jsdom does not open dialogs: these do what the browser does
    HTMLDialogElement.prototype.showModal = function (this: HTMLDialogElement) {
      this.open = true;
    };
    HTMLDialogElement.prototype.close = function (this: HTMLDialogElement) {
      this.open = false;
      this.dispatchEvent(new Event('close'));
    };
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
  });

  afterEach(() => document.documentElement.classList.remove('overflow-hidden'));

  async function render() {
    const fixture = TestBed.createComponent(MobileMenu);
    await fixture.whenStable();
    const root: HTMLElement = fixture.nativeElement;
    const burger = root.querySelector<HTMLButtonElement>('button[aria-haspopup]')!;
    const dialog = root.querySelector('dialog')!;
    const update = () => fixture.whenStable();
    return { root, burger, dialog, update };
  }

  const locked = () => document.documentElement.classList.contains('overflow-hidden');

  it('opens full screen with the links and the contact buttons', async () => {
    const { root, burger, dialog, update } = await render();
    expect(burger.getAttribute('aria-label')).toBe('Apri il menu');
    expect(burger.getAttribute('aria-expanded')).toBe('false');

    burger.click();
    await update();

    expect(dialog.open).toBe(true);
    expect(burger.getAttribute('aria-expanded')).toBe('true');
    expect(locked()).toBe(true);
    expect([...root.querySelectorAll('nav a')].map((link) => link.textContent?.trim())).toEqual([
      'La villa',
      'Camere',
      'Comfort',
      'Galleria',
      'Dove siamo',
      'Contatti',
      'Informazioni',
    ]);
    expect(dialog.querySelector('app-whatsapp-button')).not.toBeNull();
    expect(dialog.querySelector('app-call-button')).not.toBeNull();
  });

  it('closes from its button and from a link, and the page scrolls again', async () => {
    const { root, burger, dialog, update } = await render();

    burger.click();
    root.querySelector<HTMLButtonElement>('button[aria-label="Chiudi il menu"]')!.click();
    await update();
    expect(dialog.open).toBe(false);
    expect(burger.getAttribute('aria-expanded')).toBe('false');
    expect(locked()).toBe(false);

    burger.click();
    root.querySelector<HTMLAnchorElement>('nav a')!.click();
    await update();
    expect(dialog.open).toBe(false);
    expect(locked()).toBe(false);
  });

  it('unlocks the page when the browser closes it, as with Esc', async () => {
    const { burger, dialog, update } = await render();

    burger.click();
    dialog.close();
    await update();

    expect(locked()).toBe(false);
    expect(burger.getAttribute('aria-expanded')).toBe('false');
  });
});
