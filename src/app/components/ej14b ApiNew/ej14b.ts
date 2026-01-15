import { Component, inject } from '@angular/core';
import { Rickandmortyservice } from '../../services/rickandmortyservice';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-ej14b',
  imports: [CommonModule],
  templateUrl: './ej14b.html',
  styleUrl: './ej14b.css',
})
export class Ej14b {
  readonly rickandmortyservice=inject(Rickandmortyservice)
  personajes$=this.rickandmortyservice.getAll()
}
