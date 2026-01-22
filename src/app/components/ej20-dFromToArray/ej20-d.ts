import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { delay, filter, from, toArray } from 'rxjs';

@Component({
  selector: 'app-ej20-d',
  imports: [CommonModule],
  templateUrl: './ej20-d.html',
  styleUrl: './ej20-d.css',
})
export class Ej20D {
  //from se usa cuando t llega un dato uno detras de otro
  datos$ = from([1, 2, 3, 4, 5, 6]).pipe(
    filter(numero=>numero%2===0),
    toArray()
  )
}
