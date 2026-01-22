import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { delay, of, startWith } from 'rxjs';

@Component({
  selector: 'app-ej20-b',
  imports: [CommonModule],
  templateUrl: './ej20-b.html',
  styleUrl: './ej20-b.css',
})
export class Ej20B {
  status$ = of('datos listos').pipe(
    delay(2000),
    startWith('Cargando...')
  )
}
