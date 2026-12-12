import {
  Component,
  OnInit,
  Input,
  Output,
  EventEmitter,
  ChangeDetectionStrategy,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Trip } from '../models/trip';
import { TripDataService } from '../services/trip-data.service';
import { AuthenticationService } from '../services/authentication.service';

@Component({
  selector: 'app-trip-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './trip-card.component.html',
  styleUrl: './trip-card.component.css',
  // newer angular defaults to OnPush eager lets the page update when the API data comes back..
  changeDetection: ChangeDetectionStrategy.Eager,
})
export class TripCardComponent implements OnInit {
  // the trip listing component passes each trip in through here.
  @Input('trip') trip!: Trip;
  // lets the trip listing know a trip was deleted so it can reload..
  @Output() tripDeleted = new EventEmitter<string>();

  constructor(
    private router: Router,
    private tripDataService: TripDataService,
    private authenticationService: AuthenticationService,
  ) {}

  ngOnInit(): void {}

  // the template uses this to hide the edit and delete buttons when I'm logged out
  public isLoggedIn(): boolean {
    return this.authenticationService.isLoggedIn();
  }

  // stashes the trip code in local storage then opens the edit form
  public editTrip(trip: Trip): void {
    localStorage.removeItem('tripCode');
    localStorage.setItem('tripCode', trip.code);
    this.router.navigate(['edit-trip']);
  }

  // asks first then sends a delete request for this trip...
  public deleteTrip(trip: Trip): void {
    if (!confirm('Delete ' + trip.name + '?')) {
      return;
    }
    this.tripDataService.deleteTrip(trip.code).subscribe({
      next: (value: any) => {
        console.log(value);
        this.tripDeleted.emit(trip.code);
      },
      error: (error: any) => {
        console.log('Error: ' + error.message);
      },
    });
  }
}
