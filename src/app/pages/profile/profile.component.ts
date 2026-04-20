import { Component, OnInit } from '@angular/core';
import { SHARED_IMPORTS } from '../../sharedmodule/SHARED_IMPORTS';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [SHARED_IMPORTS,RouterModule,CommonModule],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})
export class ProfileComponent implements OnInit {
public user:any=null;

public shareUrl: string = '';
public showQr: boolean = false;

public constructor(public authService:AuthService){}
  ngOnInit():void{
    this.user=this.authService.getUser();
  }

  public toggleShare(): void {
    if (this.user && this.user.uid) {
      // This dynamically grabs your domain (e.g., http://localhost:4200)
      const baseUrl = window.location.origin; 
      
      // Creates the link: http://localhost:4200/public/USER2026-xyz
      this.shareUrl = `${baseUrl}/public/USER2026-${this.user.uid}`; 
      
      // Toggles the QR code visibility
      this.showQr = !this.showQr; 
    }
  }
}
