import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Ej16 } from './ej16';

describe('Ej16', () => {
  let component: Ej16;
  let fixture: ComponentFixture<Ej16>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Ej16]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Ej16);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
