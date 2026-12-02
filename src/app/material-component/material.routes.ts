import { Routes } from '@angular/router';
import { routeGuardsGuard } from '../services/route-guards-guard';
import { ManageCategory } from './manage-category/manage-category';
import { ManageProduct } from './manage-product/manage-product';
import { ManageOrder } from './manage-order/manage-order';


export const MaterialRoutes: Routes = [
    {
        path: 'category',
        component: ManageCategory,
        canActivate: [routeGuardsGuard],
        data: { expectedRole: ['admin'] }
    },
    {
        path: 'product',
        component: ManageProduct,
        canActivate: [routeGuardsGuard],
        data: { expectedRole: ['admin'] }
    },
    {
        path: 'order',
        component: ManageOrder,
        canActivate: [routeGuardsGuard],
        data: { expectedRole: ['admin', 'user'] }
    },
];
