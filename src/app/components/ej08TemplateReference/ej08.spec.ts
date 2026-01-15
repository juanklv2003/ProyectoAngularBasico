import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Ej08 } from './ej08';

describe('Ej08', () => {
  let component: Ej08;
  let fixture: ComponentFixture<Ej08>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Ej08]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Ej08);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
