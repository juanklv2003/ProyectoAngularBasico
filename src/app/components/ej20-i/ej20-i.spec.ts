import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Ej20I } from './ej20-i';

describe('Ej20I', () => {
  let component: Ej20I;
  let fixture: ComponentFixture<Ej20I>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Ej20I]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Ej20I);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
