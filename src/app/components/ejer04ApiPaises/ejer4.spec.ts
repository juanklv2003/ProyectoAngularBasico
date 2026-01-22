import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Ejer4 } from './ejer4';

describe('Ejer4', () => {
  let component: Ejer4;
  let fixture: ComponentFixture<Ejer4>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Ejer4]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Ejer4);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
