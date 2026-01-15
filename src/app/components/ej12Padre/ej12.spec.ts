import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Ej12 } from './ej12';

describe('Ej12', () => {
  let component: Ej12;
  let fixture: ComponentFixture<Ej12>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Ej12]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Ej12);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
