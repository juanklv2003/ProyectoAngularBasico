import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Ej14 } from './ej14';

describe('Ej14', () => {
  let component: Ej14;
  let fixture: ComponentFixture<Ej14>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Ej14]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Ej14);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
