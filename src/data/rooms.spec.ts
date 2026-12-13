import { ROOMS } from './rooms';

const TEXT = '#2e2a25'; // --color-fg
const LINK = '#744500'; // --color-link

describe('ROOMS', () => {
  it('has a different address for each room', () => {
    expect(new Set(ROOMS.map((room) => room.id)).size).toBe(ROOMS.length);
  });

  for (const room of ROOMS) {
    it(`keeps text and links readable on the wall of ${room.name}`, () => {
      expect(contrast(TEXT, room.wall)).toBeGreaterThanOrEqual(4.5);
      expect(contrast(LINK, room.wall)).toBeGreaterThanOrEqual(4.5);
    });
  }
});

/** WCAG contrast ratio between two #rrggbb colours. */
function contrast(first: string, second: string): number {
  const [dark, light] = [luminance(first), luminance(second)].sort((a, b) => a - b);
  return (light + 0.05) / (dark + 0.05);
}

function luminance(hex: string): number {
  const [red, green, blue] = [1, 3, 5].map((start) => {
    const value = parseInt(hex.slice(start, start + 2), 16) / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}
