import { Routes } from '@angular/router';
import { routeGuardsGuard } from '../services/route-guards-guard';
import { ManageCategory } from './manage-category/manage-category';


export const MaterialRoutes: Routes = [
    {
        path: 'category',
        component: ManageCategory,
        canActivate: [routeGuardsGuard],
        data: { expectedRole: ['admin'] }
    },
];
