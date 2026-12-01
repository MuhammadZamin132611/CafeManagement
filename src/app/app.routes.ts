import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Fulllayout } from './fulllayout/fulllayout';
import { RouteGuardService } from './services/route-guard-service';

export const routes: Routes = [
    { path: '', component: Home },
    {
        path: 'cafe',
        component: Fulllayout,
        children: [
            {
                path: '',
                redirectTo: '/cafe/dashboard',
                pathMatch: 'full',
            },
            {
                path: 'dashboard',
                loadChildren: () =>
                    import('./dashboard/dashboard.routes').then((m) => m.DashboardRoutes),
                canActivate: [RouteGuardService],
                data: {
                    expectedRole: ['admin', 'user']
                }
            },
            {
                path: '',
                loadChildren: () =>
                    import('./material-component/material.routes').then((m) => m.MaterialRoutes),
                canActivate: [RouteGuardService],
                data: {
                    expectedRole: ['admin', 'user']
                }
            },
        ]
    },

    { path: '**', component: Home }
];
