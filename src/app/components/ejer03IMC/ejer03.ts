import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'app-ejer03',
  imports: [FormsModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  templateUrl: './ejer03.html',
  styleUrl: './ejer03.css',
})
export class Ejer03 {
  altura=0
  peso=0
  imc=0.0

  handleSubmit(){
    this.imc=this.peso/this.altura**2
  }
  
  
}
