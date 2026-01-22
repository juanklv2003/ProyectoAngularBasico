import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Ej20H } from './ej20-h';

describe('Ej20H', () => {
  let component: Ej20H;
  let fixture: ComponentFixture<Ej20H>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Ej20H]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Ej20H);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
