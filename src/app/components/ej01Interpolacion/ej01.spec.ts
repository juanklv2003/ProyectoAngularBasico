import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Ej01 } from './ej01';

describe('Ej01', () => {
  let component: Ej01;
  let fixture: ComponentFixture<Ej01>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Ej01]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Ej01);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
