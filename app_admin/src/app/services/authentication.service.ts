import { Inject, Injectable } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { BROWSER_STORAGE } from '../storage';
import { User } from '../models/user';
import { AuthResponse } from '../models/auth-response';
import { TripDataService } from '../services/trip-data.service';

@Injectable({
  providedIn: 'root',
})
export class AuthenticationService {
  // Setup our storage and service access...
  constructor(
    @Inject(BROWSER_STORAGE) private storage: Storage,
    private tripDataService: TripDataService,
  ) {}

  // Variable to handle authentication responses
  authResp: AuthResponse = new AuthResponse();

  // Get our token from our storage provider...
  // key for the token 'travlr-token'
  public getToken(): string {
    let out: any;
    out = this.storage.getItem('travlr-token');
    // Make sure to return a string even if theres no token.
    if (!out) {
      return '';
    }
    return out;
  }

  // Save the token to our storage provider..
  public saveToken(token: string): void {
    this.storage.setItem('travlr-token', token);
  }

  // Logout of the application and remove the JWT from storage
  public logout(): void {
    this.storage.removeItem('travlr-token');
  }

  // Boolean to determine if we are logged in and the token is still valid. Even if we have a token we will still have to reauthenticate if the token has expired..
  public isLoggedIn(): boolean {
    const token: string = this.getToken();
    if (token) {
      try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        return payload.exp > Date.now() / 1000;
      } catch {
        // a token that cant be read counts as logged out
        return false;
      }
    } else {
      return false;
    }
  }

  // Retrieves the current user..
  public getCurrentUser(): User {
    const token: string = this.getToken();
    const { email, name } = JSON.parse(atob(token.split('.')[1]));
    return { email, name } as User;
  }

  // Login method that leverages the login method in tripDataService
  // I return the observable.. so the login page knows exactly when it worked or failed and tap saves the token as soon as it comes back
  public login(user: User, passwd: string): Observable<AuthResponse> {
    return this.tripDataService.login(user, passwd).pipe(
      tap((value: AuthResponse) => {
        this.authResp = value;
        this.saveToken(this.authResp.token);
      }),
    );
  }

  // Register method that leverages the register method in tripDataService
  // the API logs a new user in right away so it saves the token the same way
  public register(user: User, passwd: string): Observable<AuthResponse> {
    return this.tripDataService.register(user, passwd).pipe(
      tap((value: AuthResponse) => {
        this.authResp = value;
        this.saveToken(this.authResp.token);
      }),
    );
  }
}
