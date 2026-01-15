import { DatePipe, UpperCasePipe } from '@angular/common';
import { Component } from '@angular/core';
import { MayusculasParesPipe } from '../../pipes/mayusculas-pares-pipe';

@Component({
  selector: 'app-ej10',
  imports: [DatePipe, UpperCasePipe, MayusculasParesPipe],
  templateUrl: './ej10.html',
  styleUrl: './ej10.css',
})
export class Ej10 {
  hoy=new Date()
  nombre="angel"
}
