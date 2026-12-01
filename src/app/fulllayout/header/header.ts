import { Component } from '@angular/core';
import { MaterialModule } from '../../shared/material.module';
import { Router } from '@angular/router';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { Confirmation } from '../../material-component/dialog/confirmation/confirmation';
import { ChangePassword } from '../../material-component/dialog/change-password/change-password';

@Component({
  imports: [MaterialModule],
  selector: 'app-header',
  styleUrl: './header.scss',
  templateUrl: './header.html',
})
export class Header {
  role: any;

  constructor(private router: Router,
    private dialog: MatDialog
  ) { }

  logout() {
    const dialogConfig = new MatDialogConfig();
    dialogConfig.data = {
      message: 'Logout',
      confirmation: true
    };
    const dialogRef = this.dialog.open(Confirmation, dialogConfig);
    const sub = dialogRef.componentInstance.onEmitStatusChange.subscribe({
      next: (user: any) => {
        dialogRef.close();
        localStorage.removeItem('token');
        this.router.navigate(['/']);
      }
    });
  }

  changePassword() {
    const dialogConfig = new MatDialogConfig();
    dialogConfig.width = "550px";
    this.dialog.open(ChangePassword, dialogConfig);
  }
}
