import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Skeleton } from "./components/skeleton/skeleton";

@Component({
  selector: 'app-root',
  imports: [Skeleton],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('hospital');
}
