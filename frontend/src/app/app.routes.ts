import { Routes } from '@angular/router';
import { LayoutComponent } from './core/layout/layout';

export const routes: Routes = [
  {
    path: '',
    component: LayoutComponent,
    children: [
      { path: '', redirectTo: 'employees', pathMatch: 'full' },
      {
        path: 'employees',
        loadComponent: () =>
          import('./features/employees/components/employee/employee').then(
            (c) => c.EmployeeComponent,
          ),
      },
      {
        path: 'tags',
        loadComponent: () =>
          import('./features/tags/components/tag/tag').then((c) => c.TagComponent),
      },
    ],
  },
];
