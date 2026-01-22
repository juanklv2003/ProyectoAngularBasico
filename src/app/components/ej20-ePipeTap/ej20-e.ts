import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { map, of, tap } from 'rxjs';

@Component({
  selector: 'app-ej20-e',
  imports: [CommonModule],
  templateUrl: './ej20-e.html',
  styleUrl: './ej20-e.css',
})
export class Ej20E {
  resultado$=of(5).pipe(
    //los procesos se muestran por consola, el resultado final (despues) se ve en el navegador
    tap(v=>console.log('antes: ',v)),
    map(v=>v*2),
    tap(v=>console.log('despues: ',v))

  )
}
