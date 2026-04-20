import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from './auth.service';
import { catchError, switchMap, throwError } from 'rxjs';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  
  if (
      req.url.includes('/auth/signup') ||  
      req.url.includes('/forgot/') || 
      req.url.includes('/jwt/')
  ) {
      return next(req);
  }

  const authService = inject(AuthService);
  const token = authService.getAccessToken();

  // 1. Attach the current Access Token from localStorage (if it exists)
  let authReq = req;
  if (token) {
    authReq = req.clone({
      setHeaders: { Authorization: `Bearer ${token}` }
    });
  }

  // 2. Send the request to the backend
  return next(authReq).pipe(
    catchError((error: HttpErrorResponse) => {

     // 3. Catch 401 Unauthorized errors. 
      // CRITICAL: We ignore 401s from the generate-token, refresh-token, AND signout URLs 
      // so we don't get stuck in an infinite loop!
      if (
        error.status === 401 && 
        !req.url.includes('/jwt/generate-token') && 
        !req.url.includes('/jwt/refresh-token') &&
        !req.url.includes('/auth/signout') // <--- THIS IS THE FIX!
      ){
        
        // 4. Call your Spring Boot /jwt/refresh-token API
        // (Because you added withCredentials: true in AuthService, the HttpOnly cookie is sent automatically)
        return authService.generateRefreshToken().pipe(
          switchMap((response: any) => {
            
            // 5. Spring Boot sent back a JwtResponse with a new accessToken. Save it!
            authService.loginUserSetToken(response.accessToken);

            // 6. Clone the ORIGINAL request that failed, add the NEW token, and try again
            const retriedReq = req.clone({
              setHeaders: { Authorization: `Bearer ${response.accessToken}` }
            });
            
            return next(retriedReq);
          }),
          catchError((refreshError) => {
            // 7. If the refresh token is ALSO expired/revoked, force the user to log in again
            authService.logout();
            return throwError(() => refreshError);
          })
        );
      }

      // If it's a 404, 500, or any other error, just pass it along to the component
      return throwError(() => error);
    })
  );
};