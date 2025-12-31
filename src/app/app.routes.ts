import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'properties-list', pathMatch: 'full' },

  {
    path: 'properties-list',
    loadComponent: () =>
      import('./pages/properties-list/properties-list.page').then(
        (m) => m.PropertiesListPage
      ),
  },
  {
    path: 'property-create',
    loadComponent: () =>
      import('./pages/property-create/property-create.page').then(
        (m) => m.PropertyCreatePage
      ),
  },

  { path: '**', redirectTo: 'properties-list' },
];