import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-ej15',
  imports: [CommonModule],
  templateUrl: './ej15.html',
  styleUrl: './ej15.css',
})
export class Ej15 {
  user= {
    name: "Angel",
    isAdmin: false
  }
}
