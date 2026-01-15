import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Ej06 } from './ej06';

describe('Ej06', () => {
  let component: Ej06;
  let fixture: ComponentFixture<Ej06>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Ej06]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Ej06);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
