import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Ejer2 } from './ejer2';

describe('Ejer2', () => {
  let component: Ejer2;
  let fixture: ComponentFixture<Ejer2>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Ejer2]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Ejer2);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
