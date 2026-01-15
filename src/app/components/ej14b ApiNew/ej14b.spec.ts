import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Ej14b } from './ej14b';

describe('Ej14b', () => {
  let component: Ej14b;
  let fixture: ComponentFixture<Ej14b>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Ej14b]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Ej14b);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
