import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';

@Component({
  imports: [RouterOutlet, RouterLink],
  selector: 'app-root',
  styleUrl: './app.component.css',
  // newer angular defaults to onpush. eager lets the page update when the api data comes back
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './app.component.html',
})
export class App {
  // shows up in the navbar at the top of every page..
  title = 'Travlr Getaways Admin';
}
