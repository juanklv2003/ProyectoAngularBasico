import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Ej12Hijo } from './ej12-hijo';

describe('Ej12Hijo', () => {
  let component: Ej12Hijo;
  let fixture: ComponentFixture<Ej12Hijo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Ej12Hijo]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Ej12Hijo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
