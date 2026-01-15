import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-ej04',
  imports: [CommonModule],
  templateUrl: './ej04.html',
  styleUrl: './ej04.css',
})
export class Ej04 {
  numero=0

  incrementar(){
    this.numero++
  }

  decrementar(){
    this.numero--
  }
}
