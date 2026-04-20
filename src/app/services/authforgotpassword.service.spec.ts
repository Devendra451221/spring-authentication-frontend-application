import { TestBed } from '@angular/core/testing';

import { AuthforgotpasswordService } from './authforgotpassword.service';

describe('AuthforgotpasswordService', () => {
  let service: AuthforgotpasswordService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AuthforgotpasswordService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
