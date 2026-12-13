import { photoUrl } from './photo-loader';

describe('photoUrl', () => {
  it('uses the generated file with the requested width', () => {
    expect(photoUrl({ src: 'generali/front', width: 1024 })).toBe(
      '/photos/generali/front-1024.webp',
    );
  });

  it('rounds up to the next generated width', () => {
    expect(photoUrl({ src: 'generali/front', width: 700 })).toBe(
      '/photos/generali/front-1024.webp',
    );
  });

  it('falls back to the largest file', () => {
    expect(photoUrl({ src: 'generali/front' })).toBe('/photos/generali/front-2560.webp');
    expect(photoUrl({ src: 'generali/front', width: 4000 })).toBe(
      '/photos/generali/front-2560.webp',
    );
  });
});
