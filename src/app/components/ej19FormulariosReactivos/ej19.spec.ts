import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Ej19 } from './ej19';

describe('Ej19', () => {
  let component: Ej19;
  let fixture: ComponentFixture<Ej19>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Ej19]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Ej19);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
