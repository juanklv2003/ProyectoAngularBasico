import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Ej20G } from './ej20-g';

describe('Ej20G', () => {
  let component: Ej20G;
  let fixture: ComponentFixture<Ej20G>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Ej20G]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Ej20G);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
