import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-ejer01',
  imports: [CommonModule],
  templateUrl: './ejer01.html',
  styleUrl: './ejer01.css',
})
export class Ejer01 {
  color="red"

  numeros=[10,13,100,2403,1232,122435,543,2334,2]

  isEven(numero:number){
    return numero%2===0
  }

}
