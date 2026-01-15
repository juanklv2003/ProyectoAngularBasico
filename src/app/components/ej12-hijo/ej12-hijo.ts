import { Component, input } from '@angular/core';

@Component({
  selector: 'app-ej12-hijo',
  imports: [],
  templateUrl: './ej12-hijo.html',
  styleUrl: './ej12-hijo.css',
})
export class Ej12Hijo {
  //@Input() nombre = ''
  nombre=input.required();
}
