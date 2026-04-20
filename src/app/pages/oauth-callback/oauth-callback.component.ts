import { Component, OnInit } from '@angular/core';
import { SHARED_IMPORTS } from '../../sharedmodule/SHARED_IMPORTS';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { AuthService } from '../../services/auth.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-oauth-callback',
  standalone: true,
  imports: [SHARED_IMPORTS, RouterModule, CommonModule],
  templateUrl: './oauth-callback.component.html',
  styleUrl: './oauth-callback.component.css'
})
export class OauthCallbackComponent implements OnInit {
  
  public constructor(
    private router: Router,
    private activatedRoute: ActivatedRoute,
    private http: HttpClient,
    private authService: AuthService,
    private snackbar: MatSnackBar
  ) {}

  ngOnInit(): void {
    const accessToken = this.activatedRoute.snapshot.queryParamMap.get('accessToken');
    
    if (accessToken) {
      // 1. Save the token
      this.authService.loginUserSetToken(accessToken);

      // 2. Clean the token from the URL bar silently
      this.router.navigate([], { 
        queryParams: { accessToken: null }, 
        queryParamsHandling: 'merge',
        replaceUrl: true // Prevents the messy URL from being saved in browser history
      });

      // 3. Fetch user details using the new token 
      this.authService.getCurrentUser().subscribe({
        next: (response: any) => {
          this.authService.setUser(response);

          // 4. Route based on role
          // Note: Ensure your Spring Boot roles match these strings exactly (e.g., 'ADMIN' vs 'ROLE_ADMIN')
          if (this.authService.getUserRole().includes('ROLE_ADMIN') || this.authService.hasRole('ROLE_ADMIN')) {
            this.router.navigate(['/admin']); 
          } else if (this.authService.getUserRole().includes('ROLE_NORMAL') || this.authService.hasRole('ROLE_NORMAL')) {
            this.router.navigate(['/user/profile']); // Updated to match your routes!
          }
        },
        error: (error) => {
          console.error(error);
          this.snackbar.open('Login failed! Please try again.', 'OK', {
            duration: 3000
          });
          this.router.navigate(['/login']);
        }
      });
    } else {
      // If someone navigates to this component without a token, send them to login
      this.router.navigate(['/login']);
    }
  }
}