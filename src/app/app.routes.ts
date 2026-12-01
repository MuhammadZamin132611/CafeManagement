import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Fulllayout } from './fulllayout/fulllayout';
import { routeGuardsGuard } from './services/route-guards-guard';
import { guestGuard } from './services/guest-guard';

export const routes: Routes = [
    {
        path: '',
        component: Home,
        canActivate: [guestGuard]
    },
    {
        path: 'cafe',
        component: Fulllayout,
        canActivate: [routeGuardsGuard],
        data: { expectedRole: ['admin', 'user'] },
        children: [
            {
                path: '',
                redirectTo: 'dashboard',
                pathMatch: 'full',
            },
            {
                path: 'dashboard',
                loadChildren: () =>
                    import('./dashboard/dashboard.routes').then((m) => m.DashboardRoutes),
                data: { expectedRole: ['admin', 'user'] }
            },
            {
                path: '',
                loadChildren: () =>
                    import('./material-component/material.routes').then((m) => m.MaterialRoutes),
                data: { expectedRole: ['admin', 'user'] }
            },
        ]
    },
    {
        path: '**',
        redirectTo: ''
    }
];