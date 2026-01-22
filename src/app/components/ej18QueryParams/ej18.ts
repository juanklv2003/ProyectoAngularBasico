import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-ej18',
  imports: [],
  templateUrl: './ej18.html',
  styleUrl: './ej18.css',
})
export class Ej18 {
  titulo=''
  especialidad=''

  activeRoute=inject(ActivatedRoute)
  router=inject(Router)

  ngOnInit(){
    this.activeRoute.queryParams.subscribe(params =>{
      this.titulo=params['titulo'] || ''
      this.especialidad=params['especialidad'] || ''
    })
  }

// ngOnInit(){
//   this.titulo=this.activeRoute.snapshot.queryParams['titulo']
//   this.especialidad=this.activeRoute.snapshot.queryParams['especialidad']

// }

cambiarParametros(){
  this.router.navigate([],{
    queryParams: {titulo:'React', especialidad:'programacion'}
  })
}
}
