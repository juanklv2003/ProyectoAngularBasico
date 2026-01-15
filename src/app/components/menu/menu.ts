import { Component } from '@angular/core';
// Importamos ambos: RouterLink para los enlaces y RouterOutlet para el contenedor
import { RouterLink, RouterOutlet } from '@angular/router'; 

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [RouterLink, RouterOutlet], // <--- Agregado RouterOutlet aquí
  templateUrl: './menu.html',
  styleUrl: './menu.css',
})
export class Menu {
  // Tu lógica
}