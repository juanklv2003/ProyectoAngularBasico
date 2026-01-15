import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Character } from '../models/Character';

//ponemos lo q vamos a obtener de la api


interface Characters{
  results:Character[]
}

@Injectable({
  providedIn: 'root',
})
export class Rickandmortyservice {
  // constructor(private HttpClient httpClient){//ANTIGUA// }

  httpClient=inject(HttpClient)

  //Aqui nos conectamos a la api
  getAll(){
      const URL= 'https://rickandmortyapi.com/api/character'

      return this.httpClient.get<Characters>(URL)// devuelve OBSERVABLE
  }
}
