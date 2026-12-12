import { TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';
import { AuthenticationService } from './authentication.service';
import { TripDataService } from './trip-data.service';
import { validToken, expiredToken } from '../data/tokens';

// tests the login logic with mock tokens and a fake data service instead of the real api..
describe('AuthenticationService', () => {
  let service: AuthenticationService;
  // fake API the right password returns a token anything else returns a 401
  const mockTripData = {
    login: (user: any, passwd: string) =>
      passwd === 'Travlr2026!' ? of({ token: validToken }) : throwError(() => ({ status: 401 })),
  };

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [{ provide: TripDataService, useValue: mockTripData }],
    });
    service = TestBed.inject(AuthenticationService);
  });

  it('is logged out when there is no token', () => {
    expect(service.isLoggedIn()).toBe(false);
  });

  it('is logged in with a valid token and reads the user from it', () => {
    service.saveToken(validToken);
    expect(service.isLoggedIn()).toBe(true);
    expect(service.getCurrentUser().email).toBe('admin@travlr.com');
  });

  it('is logged out when the token has expired', () => {
    service.saveToken(expiredToken);
    expect(service.isLoggedIn()).toBe(false);
  });

  it('saves the token after a successful login', () => {
    service.login({ name: '', email: 'admin@travlr.com' }, 'Travlr2026!').subscribe();
    expect(service.getToken()).toBe(validToken);
    expect(service.isLoggedIn()).toBe(true);
  });

  it('does not save a token when the password is wrong', () => {
    service.login({ name: '', email: 'admin@travlr.com' }, 'wrong').subscribe({ error: () => {} });
    expect(service.getToken()).toBe('');
    expect(service.isLoggedIn()).toBe(false);
  });

  it('removes the token on logout', () => {
    service.saveToken(validToken);
    service.logout();
    expect(service.isLoggedIn()).toBe(false);
  });
});
