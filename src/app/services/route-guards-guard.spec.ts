import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';
import { routeGuardsGuard } from './route-guards-guard';

describe('routeGuardsGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) =>
    TestBed.runInInjectionContext(() => routeGuardsGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
