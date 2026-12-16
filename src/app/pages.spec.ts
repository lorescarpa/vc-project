import { ROOMS } from '../data/rooms';
import { pageUrl } from './pages';

describe('pageUrl', () => {
  it('gives the address of each page in both languages', () => {
    const iris = ROOMS.find((room) => room.id === 'iris')!;
    expect(pageUrl('it', null)).toBe('/');
    expect(pageUrl('en', null)).toBe('/en/');
    expect(pageUrl('it', 'info')).toBe('/informazioni');
    expect(pageUrl('en', 'info')).toBe('/en/info');
    expect(pageUrl('it', 'privacy')).toBe('/privacy');
    expect(pageUrl('en', 'privacy')).toBe('/en/privacy');
    expect(pageUrl('it', iris)).toBe('/camere/iris');
    expect(pageUrl('en', iris)).toBe('/en/rooms/iris');
  });
});
