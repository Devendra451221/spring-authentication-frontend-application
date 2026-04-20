import { TestBed } from '@angular/core/testing';

import { AuthregisterationService } from './authregisteration.service';

describe('AuthregisterationService', () => {
  let service: AuthregisterationService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AuthregisterationService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
