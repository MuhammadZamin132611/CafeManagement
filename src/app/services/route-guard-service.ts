import { inject, Service } from '@angular/core';
import { AuthService } from './auth-service';
import { ActivatedRouteSnapshot, Router } from '@angular/router';
import { Snackbar } from './snackbar';
import { jwtDecode } from 'jwt-decode';
import { GlobalConstants } from '../shared/global-constants';

@Service()
export class RouteGuardService {
    public auth = inject(AuthService);
    public router = inject(Router);
    private snackBarService = inject(Snackbar);


    canActivate(route: ActivatedRouteSnapshot): boolean {
        const expectedRoleArray: string[] = route.data['expectedRole'] ?? [];
        const token = localStorage.getItem('token');

        if (!token) {
            localStorage.clear();
            this.router.navigate(['/']);
            return false;
        }

        let tokenPayload: any;
        try {
            tokenPayload = jwtDecode(token);
        } catch (error) {
            localStorage.clear();
            this.router.navigate(['/']);
            return false;
        }

        let expectedRole = '';
        for (let i = 0; i < expectedRoleArray.length; i++) {
            if (expectedRoleArray[i] === tokenPayload?.role) {
                expectedRole = tokenPayload.role;
            }
        }

        if (tokenPayload?.role === 'user' || tokenPayload?.role === 'admin') {
            if (this.auth.isAuthenticated() && tokenPayload.role === expectedRole) {
                return true;
            }
            this.snackBarService.openSnackBar(GlobalConstants.unauthorized, GlobalConstants.error);
            this.router.navigate(['/cafe/dashboard']);
            return false;
        } else {
            this.router.navigate(['/']);
            localStorage.clear();
            return false;
        }
    }
}
