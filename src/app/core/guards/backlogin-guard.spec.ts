import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';
import { backloginGuard } from './backlogin-guard';

describe('backloginGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) =>
    TestBed.runInInjectionContext(() => backloginGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
