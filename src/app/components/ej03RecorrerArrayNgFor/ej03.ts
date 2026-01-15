import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-ej03',
  //importatne importar
  imports: [CommonModule],
  templateUrl: './ej03.html',
  styleUrl: './ej03.css',
})
export class Ej03 {
  profes=["Antonio", "Pepe", "Marta", "Angel"]
}
