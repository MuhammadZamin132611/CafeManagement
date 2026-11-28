import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Fulllayout } from './fulllayout/fulllayout';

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
            },
            {
                path: '',
                loadChildren: () =>
                    import('./material-component/material.routes').then((m) => m.MaterialRoutes),
            },
        ]
    },

    { path: '**', component: Home }
];
