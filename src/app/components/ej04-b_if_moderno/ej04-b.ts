import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-ej04-b',
  imports: [CommonModule],
  templateUrl: './ej04-b.html',
  styleUrl: './ej04-b.css',
})
export class Ej04B {
  numero=0

  incrementar(){
    this.numero++
  }

  decrementar(){
    this.numero--
  }

  isEven(){
    return this.numero%2===0
  }
}
