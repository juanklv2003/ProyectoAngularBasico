import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Ejer01 } from './ejer01';

describe('Ejer01', () => {
  let component: Ejer01;
  let fixture: ComponentFixture<Ejer01>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Ejer01]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Ejer01);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
