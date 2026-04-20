import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { SHARED_IMPORTS } from '../../sharedmodule/SHARED_IMPORTS';
import { AuthService } from '../../services/auth.service';
import { AuthregisterationService } from '../../services/authregisteration.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AuthforgotpasswordService } from '../../services/authforgotpassword.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [RouterModule,CommonModule,SHARED_IMPORTS],
  templateUrl: './forgot-password.component.html',
  styleUrl: './forgot-password.component.css'
})
export class ForgotPasswordComponent {
  passwordDta={
    email:'',
    newPass:'',
    confirmPass:''
  };
  enteredotp='';
  otpsent:boolean=false;
  emailverified:boolean=false;
  errorMessage='';

  public constructor(private authService:AuthService,
                     private authforgotpassword:AuthforgotpasswordService,
                     private snackbar:MatSnackBar
                    ){}

  public sendOtp():void{
     if(this.passwordDta.email==null || this.passwordDta.email==''){
       this.errorMessage='please provide the email first!';
      this.showError(this.errorMessage);
      return;
     }
     this.authforgotpassword.sendOtp(this.passwordDta.email).subscribe({
      next:(response:any)=>{
        this.otpsent=true;
        let message=response?.message || 'Otp sent successfully!';
        this.errorMessage=message;
        this.showError(this.errorMessage);
      },
      error:(error:any)=>{
       let message=error?.error?.message || 'failed to send otp!';
      this.errorMessage=message;
      this.showError(message);
      }
     });
  }

  public verifyOtp():void{
    if(this.enteredotp==null || this.enteredotp==''){
     this.errorMessage='Enter valid 6-digit OTP';
     this.showError(this.errorMessage);
     return;
    }

    this.authforgotpassword.verifyOtp(this.enteredotp).subscribe({
      next:(response:any)=>{
        let message=response?.message;
         if(response?.success==true){
        this.emailverified=true;
        this.errorMessage=message;
        this.showError(message);
      }else{
        this.errorMessage='Invalid OTP or Expired...!: UNVERIFIED';
        this.showError(this.errorMessage);
      }
      },
      error:(error)=>{
        let message=error?.error?.message;
      this.errorMessage=message;
      console.log(error);
      this.showError(message);
      }
    })
  }

  public changePassword(event:Event){
    if(this)
    if(this.passwordDta.newPass==null || this.passwordDta.newPass=='' || this.passwordDta.confirmPass==null ||this.passwordDta.confirmPass==''){
       this.errorMessage='Password fields cannot be null!';
       this.showError(this.errorMessage);
       return;
    }
     if(this.passwordDta.email==null || this.passwordDta.email==''){
       this.errorMessage='please provide the email first!';
      this.showError(this.errorMessage);
      return;
     }

     this.authforgotpassword.forgotPassword(this.passwordDta).subscribe({
      next:(response:any)=>{
              Swal.fire('Success', 'Password updated successfully!', 'success');
              this.passwordDta = { email: '', newPass: '', confirmPass: '' }; // Clear form
            },
            error:(error)=>{
              let message=error?.error?.message||'Failed to reset password!';
              this.showError(message);
            }
     });
    
  }

  private showError(message:string):void{
  this.snackbar.open(message, 'Close', {
        horizontalPosition:'center',
        verticalPosition:'top'
        ,
          duration: 3000
        });
 }

} 
