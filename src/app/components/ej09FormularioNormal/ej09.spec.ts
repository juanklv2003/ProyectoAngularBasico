import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Ej09 } from './ej09';

describe('Ej09', () => {
  let component: Ej09;
  let fixture: ComponentFixture<Ej09>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Ej09]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Ej09);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
