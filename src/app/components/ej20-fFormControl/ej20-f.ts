import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { debounceTime, distinctUntilChanged, map, startWith } from 'rxjs';

@Component({
  selector: 'app-ej20-f',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './ej20-f.html',
  styleUrl: './ej20-f.css',
})
export class Ej20F {
   productos = ['tu madre', 'paco', 'pepe'];
  searchControl = new FormControl('');

  filtros$ = this.searchControl.valueChanges.pipe(
    startWith(''),
    map((text) => text?.trim().toLocaleLowerCase()),
    map((text) =>
      this.productos.filter((producto) => producto.toLocaleLowerCase().includes(text || ''))
    ),
    distinctUntilChanged(),
    debounceTime(1000)
  );
}