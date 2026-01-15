import { Component, EventEmitter, output, Output } from '@angular/core';

@Component({
  selector: 'app-ej13-hijo',
  imports: [],
  templateUrl: './ej13-hijo.html',
  styleUrl: './ej13-hijo.css',
})
export class Ej13Hijo {
 //@Output() pedirDinero=new EventEmitter() ANTIGUA

 pedirDinero=output<number>()

 pedirDineroAPapa(cantidad:number){
  this.pedirDinero.emit(cantidad)
 }
}
