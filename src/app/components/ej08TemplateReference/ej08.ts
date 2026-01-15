import { Component } from '@angular/core';

@Component({
  selector: 'app-ej08',
  imports: [],
  templateUrl: './ej08.html',
  styleUrl: './ej08.css',
})
export class Ej08 {

  resultado=0

  sumar(numero1:number, numero2:number){
    this.resultado= numero1 + numero2
  }
}
