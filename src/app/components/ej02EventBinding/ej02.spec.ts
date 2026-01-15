import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Ej02 } from './ej02';

describe('Ej02', () => {
  let component: Ej02;
  let fixture: ComponentFixture<Ej02>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Ej02]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Ej02);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
