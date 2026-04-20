import { Component } from '@angular/core';
import { ENVIORMENT } from '../../../enviorments/enviorment';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { SHARED_IMPORTS } from '../../sharedmodule/SHARED_IMPORTS';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AuthService } from '../../services/auth.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [SHARED_IMPORTS, CommonModule, RouterModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
public loginDta={
  'email': '',
  'password': ''
}
public errorMessage=''

public constructor(private snackbar:MatSnackBar,
                   private authservice:AuthService,
                   private router:Router
                  ){ }

public formSubmit(event:Event){
  if (this.loginDta.email.trim() == '' || this.loginDta.email == null) {
      this.errorMessage = 'Email is required';
      return;
    }else if(this.loginDta.password.trim()=='' || this.loginDta.password==null){
       this.errorMessage = 'Password field cannot be empty';
       return;
   } 

   //login 
   this.authservice.generateToken(this.loginDta).subscribe({
    next: (response:any)=>{
      console.log("login success: ",response);

      this.authservice.loginUserSetToken(response.accessToken);
      this.authservice.getCurrentUser().subscribe({
        next:(response:any)=>{
          console.log("current user : ",response);
          this.authservice.setUser(response);  
          
          // redirect to ADMIN : admin dashoard
          // redirect to NORMAL : normal dashboard
          if(this.authservice.getUserRole().includes('ROLE_ADMIN')){
            this.router.navigate(['/admin']); 
          }else if(this.authservice.getUserRole().includes('ROLE_NORMAL')){
            this.router.navigate(['/user']);
          }else{
            this.showError('something went wrong, login failed!');
            this.authservice.logout();
              this.router.navigate(['/login']);
          }
          
        },error:(error)=>{
          let message=error?.error?.message || "Invalid Credential's...!";
          this.showError(message);
        }
      })

      // login succes
      this.showError("Login successful!");
      Swal.fire({
                         icon: "success",
                         title: "Welcome User...!",
                         text: "Logged in successfully!",
                         footer: '<a href="#">best wishes for your future ...</a>'
                       });
    },
    error:(error)=>{
      let message=error?.error?.message;
      this.errorMessage=message;
      this.showError(message);
    }
   })
}

//error message
private showError(message:any):void{
  this.snackbar.open(message, 'Close', {
                duration: 3000,
                horizontalPosition:'center',
                verticalPosition:'top'
              });
}

//login with google
public loginWithGoogle(){
   window.location.href='http://localhost:8181/oauth2/authorization/google';
}
//login with github
public loginWithGithub(){
  window.location.href='http://localhost:8181/oauth2/authorization/github';
}
}
