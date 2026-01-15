import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-ej09',
  imports: [CommonModule, FormsModule],
  templateUrl: './ej09.html',
  styleUrl: './ej09.css',
})
export class Ej09 {
  email=""
  password=""
  handleLogin(){
    alert(`te has logeado con ${this.email}`)
  }
}
