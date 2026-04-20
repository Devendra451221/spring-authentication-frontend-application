import { Component } from '@angular/core';
import { SHARED_IMPORTS } from '../../sharedmodule/SHARED_IMPORTS';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AuthService } from '../../services/auth.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [SHARED_IMPORTS,RouterModule,CommonModule],
  templateUrl: './settings.component.html',
  styleUrl: './settings.component.css'
})
export class SettingsComponent {

  public passwordData={
    currentPass:'',
    newPass:'',
    confirmPass:''
  }

  public constructor(private snackbar:MatSnackBar, private authService:AuthService){ }

  public updatePassword(){
    if(this.passwordData.currentPass.trim()=='' || this.passwordData.newPass.trim()==''){
      this.showError("Passwords cannot be empty!");
      return;
    }
    if(this.passwordData.newPass !== this.passwordData.confirmPass) {
      this.showError('New passwords do not match!');
      return;
    }
    this.authService.changePassword(this.passwordData).subscribe({
      next:(response:any)=>{
        Swal.fire('Success', 'Password updated successfully!', 'success');
        this.passwordData = { currentPass: '', newPass: '', confirmPass: '' }; // Clear form
      },
      error:(error)=>{
        let message=error?.error?.message||'Failed to update password!';
        this.showError(message);
      }
    });

  }

  //error message
private showError(message:any):void{
  this.snackbar.open(message, 'Close', {
                duration: 3000,
                horizontalPosition:'center',
                verticalPosition:'top'
              });
}
}
