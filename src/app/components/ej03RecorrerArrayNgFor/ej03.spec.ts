import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Ej03 } from './ej03';

describe('Ej03', () => {
  let component: Ej03;
  let fixture: ComponentFixture<Ej03>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Ej03]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Ej03);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
