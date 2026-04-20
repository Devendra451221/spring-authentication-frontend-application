import { Component } from '@angular/core';
import { SHARED_IMPORTS } from '../../sharedmodule/SHARED_IMPORTS';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [SHARED_IMPORTS,RouterModule,CommonModule],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css'
})
export class SidebarComponent {
 public constructor(public authService:AuthService){}

 public logout(){
  this.authService.logout();
 }
}
