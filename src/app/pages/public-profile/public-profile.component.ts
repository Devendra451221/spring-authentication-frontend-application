import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';
import { SHARED_IMPORTS } from '../../sharedmodule/SHARED_IMPORTS';
import { ENVIORMENT } from '../../../enviorments/enviorment';

@Component({
  selector: 'app-public-profile',
  standalone: true,
  imports: [CommonModule, RouterModule, SHARED_IMPORTS],
  templateUrl: './public-profile.component.html',
  styleUrl: './public-profile.component.css'
})
export class PublicProfileComponent implements OnInit {

  public profileData: any = null;
  public errorMessage: string = '';
  public isLoading: boolean = true; // Added loading state

  constructor(
    private route: ActivatedRoute,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    // 1. Grab the dynamic parameter from the URL bar
    const uid = this.route.snapshot.paramMap.get('uid');
    
    if (uid) {
      // 2. Fetch the safe data from Spring Boot
      this.authService.getPublicProfile(uid).subscribe({
        next: (data: any) => {
          this.profileData = data;
          this.isLoading = false;
        },
        error: (error: any) => {
          console.log(error);
          this.errorMessage = "Sorry, this profile is unavailable or does not exist.";
          this.isLoading = false;
        }
      });
    } else {
      this.errorMessage = "Invalid profile link.";
      this.isLoading = false;
    }
  }

  // Resolves the profile picture, handling the default image properly
  public getImageUrl(): string {
    if (!this.profileData?.profile || this.profileData.profile === 'default.png') {
      return 'assets/default.png';
    }
    return `${ENVIORMENT.apiUrl}/images/profiles/${this.profileData.profile}`;
  }
}