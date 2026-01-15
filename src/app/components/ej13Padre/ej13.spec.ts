import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Ej13 } from './ej13';

describe('Ej13', () => {
  let component: Ej13;
  let fixture: ComponentFixture<Ej13>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Ej13]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Ej13);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
