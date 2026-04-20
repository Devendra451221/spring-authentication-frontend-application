import { Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { SHARED_IMPORTS } from '../../sharedmodule/SHARED_IMPORTS';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [SHARED_IMPORTS,RouterModule,CommonModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent {
  isLoggedIn=false;
  user:any=null;
  public constructor(public authservice:AuthService,
                     private router:Router
                     ){}

  ngOnInit():void{
     this.isLoggedIn=this.authservice.isLoggedIn();
     this.user=this.authservice.getUser();

     this.authservice.loginStatus.asObservable().subscribe({
      next:(response:any)=>{ 
             this.isLoggedIn=this.authservice.isLoggedIn();
             this.user=this.authservice.getUser();
      }
     });
  }

  public logout():void{
     this.authservice.logout();
     this.isLoggedIn=false;
     this.user=null;
     this.router.navigate(['/login']);
  }
}
