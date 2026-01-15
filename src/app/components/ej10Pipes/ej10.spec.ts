import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Ej10 } from './ej10';

describe('Ej10', () => {
  let component: Ej10;
  let fixture: ComponentFixture<Ej10>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Ej10]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Ej10);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
