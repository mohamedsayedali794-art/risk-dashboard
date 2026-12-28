import { TestBed } from '@angular/core/testing';
import { Allpending } from './allpending';

describe('Allpending', () => {
  let service: Allpending;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Allpending);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
