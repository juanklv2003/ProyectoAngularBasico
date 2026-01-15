import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Ej15 } from './ej15';

describe('Ej15', () => {
  let component: Ej15;
  let fixture: ComponentFixture<Ej15>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Ej15]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Ej15);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
