import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Ej07 } from './ej07';

describe('Ej07', () => {
  let component: Ej07;
  let fixture: ComponentFixture<Ej07>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Ej07]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Ej07);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
