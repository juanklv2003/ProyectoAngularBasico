import { Component, inject } from '@angular/core';
import { CountriesService } from '../../services/countries-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-ejer4',
  imports: [CommonModule],
  templateUrl: './ejer4.html',
  styleUrl: './ejer4.css',
})
export class Ejer4 {
  readonly countriesService=inject(CountriesService)
  countries$=this.countriesService.getAll()
}
