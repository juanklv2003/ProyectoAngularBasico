import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Ej20D } from './ej20-d';

describe('Ej20D', () => {
  let component: Ej20D;
  let fixture: ComponentFixture<Ej20D>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Ej20D]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Ej20D);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
