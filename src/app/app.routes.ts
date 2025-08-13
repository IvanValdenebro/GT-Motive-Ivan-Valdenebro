import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: '/brands-list', pathMatch: 'full' },
  {
    path: 'brands-list',
    loadComponent: () =>
      import('./features/brands-list/brands-list.component').then((m) => m.BrandsListComponent),
  },
  // Lee makeId desde query params
  {
    path: 'brands',
    loadComponent: () =>
      import('./features/brands-detail/brands-detail.component').then((m) => m.BrandsDetailComponent),
  },
];
