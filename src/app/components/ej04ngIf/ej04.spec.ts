import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Ej04 } from './ej04';

describe('Ej04', () => {
  let component: Ej04;
  let fixture: ComponentFixture<Ej04>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Ej04]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Ej04);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
