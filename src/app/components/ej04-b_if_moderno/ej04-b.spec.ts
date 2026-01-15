import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Ej04B } from './ej04-b';

describe('Ej04B', () => {
  let component: Ej04B;
  let fixture: ComponentFixture<Ej04B>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Ej04B]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Ej04B);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
