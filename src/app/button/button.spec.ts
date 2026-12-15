import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { lucidePhone } from '@ng-icons/lucide';
import { Button } from './button';

@Component({
  imports: [Button],
  template: `
    <a appButton class="mt-6" href="/rooms">Rooms</a>
    <button
      appButton
      type="button"
      [variant]="variant()"
      [icon]="icon"
      (click)="clicks = clicks + 1"
    >
      Call
    </button>
  `,
})
class Host {
  readonly variant = signal<'primary' | 'secondary'>('primary');
  readonly icon = lucidePhone;
  clicks = 0;
}

describe('Button', () => {
  async function render() {
    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    const root: HTMLElement = fixture.nativeElement;
    return { fixture, link: root.querySelector('a')!, button: root.querySelector('button')! };
  }

  it('is secondary and has no icon by default', async () => {
    const { link } = await render();

    expect(link.classList).toContain('bg-surface');
    expect(link.classList).not.toContain('bg-primary');
    expect(link.querySelector('ng-icon')).toBeNull();
  });

  it('keeps the attributes and classes of the native element', async () => {
    const { link } = await render();

    expect(link.getAttribute('href')).toBe('/rooms');
    expect(link.classList).toContain('mt-6');
    expect(link.classList).toContain('min-h-12');
  });

  it('switches variant', async () => {
    const { fixture, button } = await render();
    expect(button.classList).toContain('bg-primary');

    fixture.componentInstance.variant.set('secondary');
    await fixture.whenStable();

    expect(button.classList).not.toContain('bg-primary');
    expect(button.classList).toContain('bg-surface');
  });

  it('hides the icon from screen readers and stays clickable', async () => {
    const { fixture, button } = await render();
    expect(button.querySelector('ng-icon')?.getAttribute('aria-hidden')).toBe('true');

    button.click();

    expect(fixture.componentInstance.clicks).toBe(1);
  });
});
