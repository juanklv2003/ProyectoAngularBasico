import { Component } from '@angular/core';

@Component({
  selector: 'app-ej02',
  imports: [],
  templateUrl: './ej02.html',
  styleUrl: './ej02.css',
})
export class Ej02 {
  //atr
  contador=1
  //metodos
  incrementar(){
    this.contador++
  }
}
