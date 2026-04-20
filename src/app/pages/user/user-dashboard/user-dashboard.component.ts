import { Component } from '@angular/core';
import { SHARED_IMPORTS } from '../../../sharedmodule/SHARED_IMPORTS';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../services/auth.service';
import { SidebarComponent } from '../../../components/sidebar/sidebar.component';

@Component({
  selector: 'app-user-dashboard',
  standalone: true,
  imports: [SHARED_IMPORTS,RouterModule,CommonModule,SidebarComponent],
  templateUrl: './user-dashboard.component.html',
  styleUrl: './user-dashboard.component.css'
})
export class UserDashboardComponent {
  public constructor(public authService:AuthService,
    public router:Router
  ){}
}
