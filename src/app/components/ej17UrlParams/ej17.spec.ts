import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Ej17 } from './ej17';

describe('Ej17', () => {
  let component: Ej17;
  let fixture: ComponentFixture<Ej17>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Ej17]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Ej17);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
