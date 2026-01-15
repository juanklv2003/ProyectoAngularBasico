import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Ej11 } from './ej11';

describe('Ej11', () => {
  let component: Ej11;
  let fixture: ComponentFixture<Ej11>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Ej11]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Ej11);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
