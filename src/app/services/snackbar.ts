import { inject, Service } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

@Service()
export class Snackbar {

    private snackBar = inject(MatSnackBar);

    openSnackBar(message: any, action: string) {
        if (action === 'error') {
            this.snackBar.open(message, '', {
                horizontalPosition: 'right',
                verticalPosition: 'top',
                duration: 2000,
                panelClass: ['black-snackbar']
            });
        }
        else {
            this.snackBar.open(message, '', {
                horizontalPosition: 'right',
                verticalPosition: 'top',
                duration: 2000,
                panelClass: ['green-snackbar']
            });
        }
    }
}
