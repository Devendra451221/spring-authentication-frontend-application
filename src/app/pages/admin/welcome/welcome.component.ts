import { Component } from '@angular/core';
import { SHARED_IMPORTS } from '../../../sharedmodule/SHARED_IMPORTS';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-welcome',
  standalone: true,
  imports: [SHARED_IMPORTS,RouterModule,CommonModule], 
  templateUrl: './welcome.component.html',
  styleUrl: './welcome.component.css'
})
export class WelcomeComponent {
 public constructor(public authService:AuthService){}
}
