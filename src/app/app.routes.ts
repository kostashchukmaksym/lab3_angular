import { Routes } from '@angular/router';
import { HomeComponent } from './features/home/home.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  {
    path: 'products',
    loadComponent: () =>
      import('./features/products/products-list.component').then((m) => m.ProductsListComponent),
  },
  {
    path: 'products/new',
    loadComponent: () =>
      import('./features/products/product-form.component').then((m) => m.ProductFormComponent),
  },
  {
    path: 'products/:id/edit',
    loadComponent: () =>
      import('./features/products/product-form.component').then((m) => m.ProductFormComponent),
  },
  {
    path: 'products/:id',
    loadComponent: () =>
      import('./features/products/product-details.component').then((m) => m.ProductDetailsComponent),
  },
  { path: '**', redirectTo: '' },
];
