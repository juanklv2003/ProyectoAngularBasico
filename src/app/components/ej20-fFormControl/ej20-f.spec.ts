import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Ej20F } from './ej20-f';

describe('Ej20F', () => {
  let component: Ej20F;
  let fixture: ComponentFixture<Ej20F>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Ej20F]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Ej20F);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
