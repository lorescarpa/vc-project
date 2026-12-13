import { TestBed } from '@angular/core/testing';
import { providePhotoLoader } from '../photo-loader';
import { Home } from './home';

describe('Home', () => {
  it('shows the name of the villa and the optimized photo', async () => {
    TestBed.configureTestingModule({ providers: [providePhotoLoader()] });
    const fixture = TestBed.createComponent(Home);
    await fixture.whenStable();
    const element: HTMLElement = fixture.nativeElement;

    expect(element.querySelector('h1')?.textContent).toBe('Villa Clori');
    expect(element.querySelector('img')?.srcset).toContain('/photos/generali/front-640.webp 640w');
  });
});
