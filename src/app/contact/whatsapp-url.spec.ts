import { ROOMS } from '../../data/rooms';
import { whatsappUrl } from './whatsapp-url';

describe('whatsappUrl', () => {
  const textOf = (url: string) => new URL(url).searchParams.get('text');

  it('asks about the villa when no room is open', () => {
    expect(textOf(whatsappUrl(null))).toContain('un soggiorno a Villa Clori');
  });

  it('names the room, and calls the suite a suite', () => {
    const iris = ROOMS.find((room) => room.id === 'iris')!;
    const suite = ROOMS.find((room) => room.isSuite)!;

    expect(textOf(whatsappUrl(iris))).toContain('la camera Iris');
    expect(textOf(whatsappUrl(suite))).toContain('la suite Glicine e Papavero');
  });

  it('writes to the given number', () => {
    expect(whatsappUrl(null, '393331234567')).toMatch(/^https:\/\/wa\.me\/393331234567\?text=/);
  });
});
