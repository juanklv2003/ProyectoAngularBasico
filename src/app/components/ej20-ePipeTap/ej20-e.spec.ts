import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Ej20E } from './ej20-e';

describe('Ej20E', () => {
  let component: Ej20E;
  let fixture: ComponentFixture<Ej20E>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Ej20E]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Ej20E);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
