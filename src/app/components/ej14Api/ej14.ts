import { Component, inject } from '@angular/core';
import { Rickandmortyservice } from '../../services/rickandmortyservice';
import { CommonModule } from '@angular/common';
import { Character } from '../../models/Character';

@Component({
  selector: 'app-ej14',
  imports: [CommonModule],
  templateUrl: './ej14.html',
  styleUrl: './ej14.css',
})
export class Ej14 {
  personajes:Character[]=[]

  rickandmortyservice=inject(Rickandmortyservice)

  
  constructor(/*private rickandmortyservice: Rickandmortyservice*/){//antiguo
    //acceder al api y leer los personajes SE DEBERIA HACER EN UN SERVICIO
    this.rickandmortyservice.getAll().subscribe(characters=>{
      console.log(characters)
      this.personajes=characters.results as any
    }) // El subscribe se ejecuta solo
  }

  
}

