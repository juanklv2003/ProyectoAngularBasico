import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
//<!--esto es programaticamente-->


@Component({
  selector: 'app-ej06',
  imports: [FormsModule],
  templateUrl: './ej06.html',
  styleUrl: './ej06.css',
})
export class Ej06 {
  url='https://i.pinimg.com/736x/48/00/52/480052be8c04593c6826057f5e0a9936.jpg';
  width=300
}
