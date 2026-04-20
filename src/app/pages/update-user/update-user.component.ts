import { Component, OnInit } from '@angular/core';
import { SHARED_IMPORTS } from '../../sharedmodule/SHARED_IMPORTS';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AuthService } from '../../services/auth.service';
import Swal from 'sweetalert2';
import { MatOption } from '@angular/material/core';

@Component({
  selector: 'app-update-user',
  standalone: true,
  imports: [SHARED_IMPORTS,RouterModule,CommonModule,MatOption],
  templateUrl: './update-user.component.html',
  styleUrl: './update-user.component.css'
})
export class UpdateUserComponent implements OnInit {

  public updateData:any={
  uname:'',
  email: 'dummy@test.com',   // <-- Satisfies @NotBlank @Email
    password: 'Password@123',
  gender:'',
  address:{
    city:'',
    state:'',
    country:''
  }
 }
 public genders=['MALE','FEMALE','OTHER'];
 public selectedFile:File | null=null;
 public errorMessage='';
 public constructor(private snackbar:MatSnackBar,
                    private authService:AuthService,
                    private router:Router
                   ){}
  
  ngOnInit(): void {
    const currentUser = this.authService.getUser();
    if (currentUser) {
      this.updateData.uname = currentUser.uname || '';
      this.updateData.gender = currentUser.gender || '';
      if (currentUser.address) {
        this.updateData.address.city = currentUser.address.city || '';
        this.updateData.address.state = currentUser.address.state || '';
        this.updateData.address.country = currentUser.address.country || '';
      }
    }
  }

 public onFileSelected(event: any): void {
    if (event.target.files && event.target.files.length > 0) {
      this.selectedFile = event.target.files[0];
      this.snackbar.open('File selected', 'Close', { duration: 2000 });
    }
  }

 public formSubmit(event:Event):void{
   event.preventDefault();
   if(this.updateData.uname==null || this.updateData.uname.length <3){
     this.errorMessage='username cannot be null or length should be > 3 !';
     this.showError(this.errorMessage);
     return;
   }
   this.authService.updateUser(this.updateData,this.selectedFile).subscribe({
    next:(response:any)=>{
       console.log("User Updated : ",response);
            this.showError('User Information Updated!');
            
            this.authService.setUser(response);

            Swal.fire({ 
                        icon: 'success',
                        title: 'Welcome ' + response?.uname,
                        text: 'User Information Updated!',
                        confirmButtonText: 'view profile?'
                      }).then((result) => {
                        if (result.isConfirmed) {
                          this.router.navigate([this.authService.hasRole('ROLE_ADMIN') ? '/admin/profile' : '/user/profile']);
                        }
                      });
    },
    error:(error)=>{
             console.log(error);
       let message=error?.error?.message;
       this.errorMessage=message;
       this.showError(this.errorMessage);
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
