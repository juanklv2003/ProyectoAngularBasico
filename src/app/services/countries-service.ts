import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Countrie {
  name: {
    common: string;
  };
  flags: {
    png: string;
    alt?: string;
  };
}

@Injectable({
  providedIn: 'root',
})
export class CountriesService {
  httpClient = inject(HttpClient);

  getAll() {
    const URL = 'https://restcountries.com/v3.1/all?fields=name,flags';
    

    return this.httpClient.get<Countrie[]>(URL);
  }
}