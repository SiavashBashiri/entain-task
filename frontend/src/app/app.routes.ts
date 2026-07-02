import { Routes } from '@angular/router';
import { Layout } from './core/layout/layout';

export const routes: Routes = [
  {
    path: '',
    component: Layout,
    children: [
      { path: '', redirectTo: 'employees', pathMatch: 'full' },
      {
        path: 'employees',
        loadComponent: () =>
          import('./features/employees/components/employee/employee').then((m) => m.Employee),
      },
      {
        path: 'tags',
        loadComponent: () => import('./features/tags/components/tag/tag').then((m) => m.Tag),
      },
    ],
  },
];
