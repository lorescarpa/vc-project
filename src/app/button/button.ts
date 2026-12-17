import { Component, input } from '@angular/core';
import { NgIcon } from '@ng-icons/core';

/**
 * Look of a button on a native element: `<a appButton>` to go somewhere, `<button appButton>` to do
 * something. Classes on the element are for its position and width only.
 */
@Component({
  host: {
    '[class]': 'variants[variant()]',
    class:
      'inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-primary px-6 py-2 text-center leading-tight font-semibold transition-colors motion-safe:duration-300 motion-safe:ease-in-out',
  },
  imports: [NgIcon],
  selector: 'a[appButton], button[appButton]',
  template: `
    @if (icon(); as svg) {
      <ng-icon [svg]="svg" aria-hidden="true" size="1.25em" />
    }
    <ng-content />
  `,
})
export class Button {
  /** `primary` is only for WhatsApp, the main action of the site. */
  /**
   * `wall` is on the colour of a room's wall, which the element sets as its background and as the
   * colour of the focus outline.
   */
  readonly variant = input<'primary' | 'secondary' | 'wall'>('secondary');
  /** SVG source from ng-icons, shown before the label. */
  readonly icon = input<string>();

  /** The focus outline has the colour of the button; on `secondary` the colour of its border. */
  protected readonly variants = {
    primary:
      'bg-primary text-on-primary focus-visible:outline-primary hover:border-primary-hover hover:bg-primary-hover active:border-primary-hover active:bg-primary-hover',
    secondary:
      'bg-surface text-link focus-visible:outline-primary hover:bg-secondary-hover active:bg-secondary-hover hover:brightness-95 active:brightness-90',
    wall: 'border-transparent text-fg hover:brightness-95 active:brightness-90',
  };
}
