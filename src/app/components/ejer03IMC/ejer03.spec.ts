import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Ejer03 } from './ejer03';

describe('Ejer03', () => {
  let component: Ejer03;
  let fixture: ComponentFixture<Ejer03>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Ejer03]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Ejer03);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
