import { TestBed, ComponentFixture } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { of } from 'rxjs';
import { vi } from 'vitest';
import { TripCardComponent } from './trip-card.component';
import { TripDataService } from '../services/trip-data.service';
import { trips } from '../data/trips';
import { validToken } from '../data/tokens';

// tests the trip card with one trip from my mock data no API or database needed...
describe('TripCardComponent', () => {
  let fixture: ComponentFixture<TripCardComponent>;
  let component: TripCardComponent;
  // fake version of the data service so delete never hits the real api
  const mockService = { deleteTrip: vi.fn(() => of({ message: 'deleted' })) };

  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [TripCardComponent],
      providers: [provideRouter([]), { provide: TripDataService, useValue: mockService }],
    }).compileComponents();

    fixture = TestBed.createComponent(TripCardComponent);
    component = fixture.componentInstance;
    component.trip = trips[0] as any;
    fixture.detectChanges();
  });

  it('renders the mock trip name, resort, and price', () => {
    const card: HTMLElement = fixture.nativeElement;
    expect(card.querySelector('.card-header')?.textContent).toContain('Gale Reef');
    expect(card.textContent).toContain('Emerald Bay, 3 stars');
    expect(card.textContent).toContain('$799.00');
  });

  it('stashes the trip code and opens the edit page when Edit Trip is clicked', () => {
    const router = TestBed.inject(Router);
    const navSpy = vi.spyOn(router, 'navigate').mockResolvedValue(true);
    component.editTrip(trips[0] as any);
    expect(localStorage.getItem('tripCode')).toBe('GALR210214');
    expect(navSpy).toHaveBeenCalledWith(['edit-trip']);
  });

  it('calls deleteTrip on the service when the delete is confirmed', () => {
    vi.spyOn(window, 'confirm').mockReturnValue(true);
    component.deleteTrip(trips[0] as any);
    expect(mockService.deleteTrip).toHaveBeenCalledWith('GALR210214');
  });

  it('hides the Edit and Delete buttons when logged out', () => {
    expect(fixture.nativeElement.querySelector('.card-footer')).toBeNull();
  });

  it('shows the Edit and Delete buttons when logged in with a valid token', () => {
    localStorage.setItem('travlr-token', validToken);
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('Edit Trip');
    expect(fixture.nativeElement.textContent).toContain('Delete Trip');
  });
});
