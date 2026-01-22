import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Ej20C } from './ej20-c';

describe('Ej20C', () => {
  let component: Ej20C;
  let fixture: ComponentFixture<Ej20C>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Ej20C]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Ej20C);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
