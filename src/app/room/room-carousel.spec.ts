import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ROOMS } from '../../data/rooms';
import { RoomCarousel } from './room-carousel';

@Component({
  imports: [RoomCarousel],
  template: `<app-room-carousel [rooms]="rooms" />`,
})
class Host {
  readonly rooms = ROOMS;
}

describe('RoomCarousel', () => {
  it('lists a card for every room, in order', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    const root: HTMLElement = fixture.nativeElement;

    const names = [...root.querySelectorAll('ul > li > app-room-card h3')].map((h) =>
      h.textContent?.trim(),
    );
    expect(names).toEqual(ROOMS.map((room) => room.name));
  });
});
