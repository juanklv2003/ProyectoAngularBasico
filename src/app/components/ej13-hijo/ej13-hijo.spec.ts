import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Ej13Hijo } from './ej13-hijo';

describe('Ej13Hijo', () => {
  let component: Ej13Hijo;
  let fixture: ComponentFixture<Ej13Hijo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Ej13Hijo]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Ej13Hijo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
