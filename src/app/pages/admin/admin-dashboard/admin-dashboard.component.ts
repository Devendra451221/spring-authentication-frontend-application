import { Component } from '@angular/core';
import { SHARED_IMPORTS } from '../../../sharedmodule/SHARED_IMPORTS';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../services/auth.service';
import { SidebarComponent } from '../../../components/sidebar/sidebar.component';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [SHARED_IMPORTS,RouterModule,CommonModule,SidebarComponent], 
  templateUrl: './admin-dashboard.component.html',
  styleUrl: './admin-dashboard.component.css'
})
export class AdminDashboardComponent {
public constructor(public authService:AuthService){}
}
