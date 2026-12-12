import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Router } from '@angular/router';
import { AuthenticationService } from '../services/authentication.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css',
  // newer angular defaults to onpush. Eager lets the page update when the api data comes back.
  changeDetection: ChangeDetectionStrategy.Eager,
})
export class NavbarComponent implements OnInit {
  constructor(
    private authenticationService: AuthenticationService,
    private router: Router,
  ) {}

  ngOnInit() {}

  // used by the template to flip between login/logout
  public isLoggedIn(): boolean {
    return this.authenticationService.isLoggedIn();
  }

  // removes the token and sends the admin back to the trip list...
  public onLogout(): void {
    this.authenticationService.logout();
    this.router.navigate(['']);
  }
}
