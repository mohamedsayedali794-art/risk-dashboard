import { TestBed } from '@angular/core/testing';
import { Checkerservices } from './checkerservices';

describe('Checkerservices', () => {
  let service: Checkerservices;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Checkerservices);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
