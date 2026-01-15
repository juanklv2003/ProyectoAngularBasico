import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'mayusculasPares',
})
export class MayusculasParesPipe implements PipeTransform {

  transform(value: string, ...args: unknown[]): string {
    let letras = value.split('')
    let arrayLetras =letras.map((letras,index)=>{
      return index%2===0?letras.toUpperCase():letras.toLowerCase()
    });

    return arrayLetras.join('')
  }

}
