import { TestBed } from '@angular/core/testing';
import { LanguageSwitch } from './language-switch';

describe('LanguageSwitch', () => {
  async function render() {
    const fixture = TestBed.createComponent(LanguageSwitch);
    await fixture.whenStable();
    const root: HTMLElement = fixture.nativeElement;
    const button = root.querySelector('button')!;
    const panel = root.querySelector<HTMLElement>('[popover]')!;
    return { fixture, root, button, panel };
  }

  it('shows the flag of the current language on a button named after it', async () => {
    const { root, button } = await render();
    expect(button.getAttribute('aria-label')).toBe('Lingua: italiano');
    expect(button.querySelector('app-flag svg rect[fill="#009246"]')).toBeTruthy();
    expect(root.querySelector('button app-flag')!.getAttribute('aria-hidden')).toBe('true');
  });

  it('opens a list with both languages and marks the current one', async () => {
    const { root, button, panel } = await render();
    expect(button.getAttribute('popovertarget')).toBe(panel.id);
    const links = [...root.querySelectorAll<HTMLAnchorElement>('[popover] a')];
    expect(links.map((a) => [a.textContent!.trim(), a.lang, a.getAttribute('href')])).toEqual([
      ['Italiano', 'it', '/'],
      ['English', 'en', '/en/'],
    ]);
    expect(links.map((a) => a.getAttribute('aria-current'))).toEqual(['true', null]);
  });

  it('tells whether the list is open', async () => {
    const { fixture, button, panel } = await render();
    expect(button.getAttribute('aria-expanded')).toBe('false');
    panel.dispatchEvent(Object.assign(new Event('toggle'), { newState: 'open' }));
    await fixture.whenStable();
    expect(button.getAttribute('aria-expanded')).toBe('true');
  });

  it('gives every switch of a page its own list', async () => {
    const first = await render();
    const second = await render();
    expect(first.panel.id).not.toBe(second.panel.id);
  });
});
