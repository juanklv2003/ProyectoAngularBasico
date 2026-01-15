import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-ej17',
  imports: [],
  templateUrl: './ej17.html',
  styleUrl: './ej17.css',
})
export class Ej17 implements OnInit{
  activeRouter=inject(ActivatedRoute)
  id=''
  ngOnInit(){
    this.id = this.activeRouter.snapshot.params['id']

  }
}
