import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-ej19',
  imports: [CommonModule, ReactiveFormsModule, MatButtonModule],
  templateUrl: './ej19.html',
  styleUrl: './ej19.css',
})
export class Ej19 {
  formBuilder=inject(FormBuilder)

  form: FormGroup= new FormGroup({})

  ngOnInit(){
    this.form=this.formBuilder.group(
      {
        name:['', [Validators.required, Validators.minLength(3)]],
        email:['', [Validators.email]]
      }
    )
  }

  handleSubmit(){
    alert(`Me mandaste los datos correctamente:
      ${this.form.value.name},
      ${this.form.value.email},
    `)
  }
}
