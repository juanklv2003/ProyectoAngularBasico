import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { map, of } from 'rxjs';

@Component({
  selector: 'app-ej20-c',
  imports: [CommonModule],
  templateUrl: './ej20-c.html',
  styleUrl: './ej20-c.css',
})
export class Ej20C {
  precioConIva$ = of(100).pipe(
    map(precioSinIva => precioSinIva * 1.21),
    map(precio => precio.toFixed(2)),
    map(precio => precio + '$'),
  )
}
