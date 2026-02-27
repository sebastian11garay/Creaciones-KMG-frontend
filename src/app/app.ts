import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavBar } from './shared/layout/nav-bar/nav-bar';
import { Footer } from './shared/layout/footer/footer';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
  imports: [RouterOutlet, NavBar, Footer]

})
export class App {
  protected readonly title = signal('frontend');
}
