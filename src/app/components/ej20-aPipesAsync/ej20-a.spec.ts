import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Ej20A } from './ej20-a';

describe('Ej20A', () => {
  let component: Ej20A;
  let fixture: ComponentFixture<Ej20A>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Ej20A]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Ej20A);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
