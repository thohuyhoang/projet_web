import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Grids } from './components/grids/grids';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Grids],
  templateUrl: './app.html',
  styleUrl: './app.css'
})


export class App {
  protected readonly title = signal('Web2 frontend');
}
