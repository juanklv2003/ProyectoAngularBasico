import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Ej18 } from './ej18';

describe('Ej18', () => {
  let component: Ej18;
  let fixture: ComponentFixture<Ej18>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Ej18]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Ej18);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
