import { Component, OnInit } from '@angular/core';
import { MaterialModule } from '../shared/material.module';
import { BestSeller } from '../best-seller/best-seller';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { Signup } from '../signup/signup';
import { ForgotPassword } from '../forgot-password/forgot-password';
import { Login } from '../login/login';
import { User } from '../services/user';
import { Router } from '@angular/router';
import { Snackbar } from '../services/snackbar';

@Component({
  imports: [MaterialModule, BestSeller],
  selector: 'app-home',
  styleUrl: './home.scss',
  templateUrl: './home.html',
})
export class Home implements OnInit {

  constructor(private dialog: MatDialog,
    private userService: User,
    private router: Router,
    private snackbarService: Snackbar
  ) { }

  ngOnInit(): void {
    this.userService.checkToken().subscribe({
      next: (response: any) => {
        this.router.navigate(['/cafe/dashboard']);
      }, error: (error: any) => {
        this.snackbarService.openSnackBar(error, '');
        console.log(error.error?.message);
      }
    })
  }

  handleSignupAction() {
    const dialogConfig = new MatDialogConfig();
    dialogConfig.width = "550px";
    this.dialog.open(Signup, dialogConfig);
  }

  handleForgotPasswordAction() {
    const dialogConfig = new MatDialogConfig();
    dialogConfig.width = "550px";
    this.dialog.open(ForgotPassword, dialogConfig);
  }

  handleLoginAction() {
    const dialogConfig = new MatDialogConfig();
    dialogConfig.width = "550px";
    this.dialog.open(Login, dialogConfig);
  }
}
