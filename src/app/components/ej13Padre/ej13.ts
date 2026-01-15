import { Component } from '@angular/core';
import { Ej13Hijo } from "../ej13-hijo/ej13-hijo";

@Component({
  selector: 'app-ej13',
  imports: [Ej13Hijo],
  templateUrl: './ej13.html',
  styleUrl: './ej13.css',
})
export class Ej13 {
  mensaje=''
  solicitarDinero(cantidad:number){
    this.mensaje="te doy "+cantidad
  }
}
