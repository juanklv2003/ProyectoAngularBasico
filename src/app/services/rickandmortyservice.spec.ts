import { TestBed } from '@angular/core/testing';

import { Rickandmortyservice } from './rickandmortyservice';

describe('Rickandmortyservice', () => {
  let service: Rickandmortyservice;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Rickandmortyservice);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
