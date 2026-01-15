import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Ej03B } from './ej03-b';

describe('Ej03B', () => {
  let component: Ej03B;
  let fixture: ComponentFixture<Ej03B>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Ej03B]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Ej03B);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
