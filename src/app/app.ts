import { Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Ej00Introduccion } from './components/ej00-introduccion/ej00-introduccion';
import { Ej01 } from './components/ej01Interpolacion/ej01';
import { Menu } from "./components/menu/menu";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Menu],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('teoriaAngular');
}
