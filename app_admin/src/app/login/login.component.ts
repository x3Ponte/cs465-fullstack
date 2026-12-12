import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthenticationService } from '../services/authentication.service';
import { User } from '../models/user';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
  // newer angular defaults to onpush Eager lets the page update when the api data comes back..
  changeDetection: ChangeDetectionStrategy.Eager,
})
export class LoginComponent implements OnInit {
  public formError: string = '';
  submitted = false;

  // bound to the inputs on the form with ngmodel..
  credentials = {
    name: '',
    email: '',
    password: '',
  };

  constructor(
    private router: Router,
    private authenticationService: AuthenticationService,
  ) {}

  ngOnInit(): void {}

  // runs when sign in is clicked, checks the fields before calling the API...
  public onLoginSubmit(): void {
    this.formError = '';
    if (!this.credentials.email || !this.credentials.password) {
      this.formError = 'All fields are required, please try again';
    } else {
      this.doLogin();
    }
  }

  // sends the email and password to the API then goes to the trip list if it worked.
  private doLogin(): void {
    let newUser = {
      name: this.credentials.name,
      email: this.credentials.email,
    } as User;

    this.authenticationService.login(newUser, this.credentials.password).subscribe({
      next: () => {
        this.router.navigate(['']);
      },
      error: (error: any) => {
        // a 401 from the API means the email or password was wrong..
        console.log('Error: ' + error.message);
        this.formError = 'Invalid email or password, please try again';
      },
    });
  }
}
