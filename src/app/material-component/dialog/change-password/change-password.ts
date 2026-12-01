import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { User } from '../../../services/user';
import { MatDialogRef } from '@angular/material/dialog';
import { NgxUiLoaderService } from 'ngx-ui-loader';
import { Snackbar } from '../../../services/snackbar';
import { MaterialModule } from '../../../shared/material.module';
import { NgClass } from '@angular/common';
import { GlobalConstants } from '../../../shared/global-constants';

@Component({
  imports: [MaterialModule, NgClass, ReactiveFormsModule],
  selector: 'app-change-password',
  styleUrl: './change-password.scss',
  templateUrl: './change-password.html',
})
export class ChangePassword implements OnInit {


  oldPassword: boolean = true;
  newPassword: boolean = true;
  confirmPassword: boolean = true;
  changePasswordForm!: FormGroup;
  responseMessage: any;

  private formBuilder = inject(FormBuilder);
  private userService = inject(User);
  public dialogRef = inject(MatDialogRef<ChangePassword>);
  private ngxService = inject(NgxUiLoaderService);
  private snackBarService = inject(Snackbar);

  ngOnInit(): void {
    this.changePasswordForm = this.formBuilder.group({
      oldPassword: [null, [Validators.required]],
      newPassword: [null, [Validators.required]],
      confirmPassword: [null, [Validators.required]],
    })
  }

  validateSubmit() {
    if (this.changePasswordForm.controls['newPassword'].value != this.changePasswordForm.controls['confirmPassword'].value) {
      return true;
    }
    else {
      return false;
    }
  }

  handlePasswordChangeSubmit(){
    this.ngxService.start();
    var formData = this.changePasswordForm.value;
    var data = {
      oldPassword: formData.oldPassword,
      newPassword: formData.newPassword,
      confirmPassword: formData.confirmPassword
    }

    this.userService.changePassword(data).subscribe({
          next: (response: any) => {
            this.ngxService.stop();
            this.dialogRef.close();
            localStorage.setItem('token', response.token);
            this.responseMessage = response?.message;
            this.snackBarService.openSnackBar(this.responseMessage, 'success');
          },
          error: (error) => {
            this.ngxService.stop();
            if (error.error?.message) {
              this.responseMessage = error.error?.message;
            } else {
              this.responseMessage = GlobalConstants.genericError;
            }
            this.snackBarService.openSnackBar(this.responseMessage, GlobalConstants.error);
          },
        });
  }
}
