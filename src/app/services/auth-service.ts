import { inject, Service } from '@angular/core';
import { Router } from '@angular/router';

@Service()
export class AuthService {

    private router = inject(Router);

    public isAuthenticated(): boolean {
        const token = localStorage.getItem('token');
        if (!token) {
            this.router.navigate(['/']);
            return false;
        } else {
            return true;
        }
    }
}
