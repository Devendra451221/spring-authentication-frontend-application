import { Component } from '@angular/core';
import { SHARED_IMPORTS } from '../../sharedmodule/SHARED_IMPORTS';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import {MatOption, MatSelectModule} from '@angular/material/select';
import { AuthregisterationService } from '../../services/authregisteration.service';
import { HttpClient } from '@angular/common/http';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ProfileComponent } from '../profile/profile.component';
import Swal from 'sweetalert2';
@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [SHARED_IMPORTS,RouterModule,CommonModule,MatOption],
  templateUrl: './signup.component.html',
  styleUrl: './signup.component.css'
})
export class SignupComponent {
  public user:any={
  uname:'',
  email:'',
  password:'',
  gender:'',
  authProvider:'LOCAL',
  address:{
    city:'',
    state:'',
    country:''
  }
 }
 public genders=['MALE','FEMALE','OTHER'];
 public selectedFile:File | null=null;
 public errorMessage='';
 //email verification
 public otpsent=false;
 public emailverified=false;
 public enteredotp:string|null='';

 public constructor(private authregisterservice:AuthregisterationService,
                    private http:HttpClient,
                    private router:Router,
                    private snackbar:MatSnackBar,
                    ){}

 public sendOtp():void{
  if(this.user.email==null || this.user.email==''){
      this.errorMessage='please provide the email first!';
      this.showError(this.errorMessage);
      return;
  }

  this.authregisterservice.sendOtp(this.user.email).subscribe({
    next:(response:any)=>{
      this.otpsent=true;
      let message=response?.message || 'Otp sent successfully!';
      this.errorMessage=message;
      this.showError(message)
    },
    error:(error)=>{
      let message=error?.error?.message || 'failed to send otp!';
      this.errorMessage=message;
      this.showError(message);
    }
  })
 }

 public verifyOtp():void{
   if(!this.enteredotp || this.enteredotp.length==0){
     this.errorMessage='Enter valid 6-digit OTP';
     this.showError(this.errorMessage);
     return;
   }

   this.authregisterservice.verifyOtp(this.enteredotp).subscribe({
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

 public onFileSelected(event: any): void {
    if (event.target.files && event.target.files.length > 0) {
      this.selectedFile = event.target.files[0];
      this.snackbar.open('File selected', 'Close', { duration: 2000 });
    }
  }

  public formSubmit(event:Event){
   if(!this.emailverified){
      this.errorMessage="verify the email first !";
      this.showError(this.errorMessage);
      return;
   }
   if(this.user.uname==null || this.user.uname.length <3){
     this.errorMessage='username cannot be null or length should be > 3 !';
     this.showError(this.errorMessage);
     return;
   }

   this.authregisterservice.createUser(this.user,this.selectedFile).subscribe({
    next:(response:any)=>{
      console.log("User Created : ",response);
      this.showError('Sign Up Successfull ');
      Swal.fire({ 
                  icon: 'success',
                  title: 'Welcome ' + response?.uname,
                  text: 'Registered successfully!',
                  confirmButtonText: 'Login?'
                }).then((result) => {
                  if (result.isConfirmed) {
                    this.router.navigate(['/login']);
                  }
                });
    },
    error:(error)=>{
       console.log(error);
       let message=error?.error?.message;
       this.errorMessage=message;
       this.showError(this.errorMessage);
    }
   })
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
