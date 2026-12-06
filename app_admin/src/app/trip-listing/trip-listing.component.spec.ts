import { TestBed, ComponentFixture } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { TripListingComponent } from './trip-listing.component';
import { TripDataService } from '../services/trip-data.service';
import { trips } from '../data/trips';

// tests the trip listing by handing it my mock trips instead of calling the api..
describe('TripListingComponent', () => {
  let fixture: ComponentFixture<TripListingComponent>;
  const mockService = { getTrips: () => of(trips) };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TripListingComponent],
      providers: [provideRouter([]), { provide: TripDataService, useValue: mockService }],
    }).compileComponents();

    fixture = TestBed.createComponent(TripListingComponent);
    fixture.detectChanges();
  });

  it('shows one trip card for every mock trip', () => {
    const cards = fixture.nativeElement.querySelectorAll('app-trip-card');
    expect(cards.length).toBe(3);
  });

  it('shows how many trips were loaded', () => {
    expect(fixture.nativeElement.textContent).toContain('There are 3 trips available.');
  });
});
