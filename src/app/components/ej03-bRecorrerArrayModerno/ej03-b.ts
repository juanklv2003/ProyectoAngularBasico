import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-ej03-b',
  imports: [CommonModule],
  templateUrl: './ej03-b.html',
  styleUrl: './ej03-b.css',
})
export class Ej03B {
  profes=["Antonio", "Pepe", "Marta", "Angel"]

  productos=[
    {nombre:"Cosa1", precio:1},
    {nombre:"Cosa2", precio:2},
    {nombre:"Cosa3", precio:3},
  ]

usuario={
  nombre: "Luis",
  edad: 12,
  casado: true
}
}
