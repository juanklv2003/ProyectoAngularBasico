import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Ej20B } from './ej20-b';

describe('Ej20B', () => {
  let component: Ej20B;
  let fixture: ComponentFixture<Ej20B>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Ej20B]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Ej20B);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
