import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { of } from 'rxjs';

@Component({
  selector: 'app-ej20-a',
  imports: [CommonModule],
  templateUrl: './ej20-a.html',
  styleUrl: './ej20-a.css',
})
export class Ej20A implements OnInit {
    //observable
  mensaje$ = of('Hola mundo desde rxjs')
  //mensaje = ''


  ngOnInit(): void {
    //this.mensaje$.subscribe(valor => this.mensaje = valor)
  }


}
