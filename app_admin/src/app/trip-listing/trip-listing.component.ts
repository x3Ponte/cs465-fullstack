import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { TripCardComponent } from '../trip-card/trip-card.component';
import { TripDataService } from '../services/trip-data.service';
import { Trip } from '../models/trip';
import { AuthenticationService } from '../services/authentication.service';

@Component({
  selector: 'app-trip-listing',
  standalone: true,
  imports: [CommonModule, TripCardComponent],
  templateUrl: './trip-listing.component.html',
  styleUrl: './trip-listing.component.css',
  // newer angular defaults to OnPush, Eager lets the page update when the api data comes back...
  changeDetection: ChangeDetectionStrategy.Eager,
})
export class TripListingComponent implements OnInit {
  // starts empty and gets filled in by the api call
  trips: Trip[] = [];
  message: string = '';

  constructor(
    private tripDataService: TripDataService,
    private router: Router,
    private authenticationService: AuthenticationService,
  ) {
    console.log('trip-listing constructor');
  }

  // the template uses this to hide the Add Trip button when I'm logged out..
  public isLoggedIn(): boolean {
    return this.authenticationService.isLoggedIn();
  }

  // sends the admin to the add trip form
  public addTrip(): void {
    this.router.navigate(['add-trip']);
  }

  // this just asks the service for every trip and saves them so the cards can render
  private getStuff(): void {
    this.tripDataService.getTrips().subscribe({
      next: (value: any) => {
        this.trips = value;
        if (value.length > 0) {
          this.message = 'There are ' + value.length + ' trips available.';
        } else {
          this.message = 'There were no trips retrieved from the database';
        }
        console.log(this.message);
      },
      error: (error: any) => {
        // the API sends a 404 when the database is empty.
        this.trips = [];
        this.message = 'There were no trips retrieved from the database';
        console.log('Error: ' + error.message);
      },
    });
  }

  // runs when a trip card says it deleted its trip so the list refreshes..
  public onTripDeleted(): void {
    this.getStuff();
  }

  ngOnInit(): void {
    console.log('ngOnInit');
    this.getStuff();
  }
}
