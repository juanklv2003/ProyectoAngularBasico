import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Ej05 } from './ej05';

describe('Ej05', () => {
  let component: Ej05;
  let fixture: ComponentFixture<Ej05>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Ej05]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Ej05);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
