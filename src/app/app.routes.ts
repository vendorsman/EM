import { Routes } from '@angular/router';

export const routes: Routes = [{
    path: 'dashboard',
    loadComponent: () =>
        import('./features/dashboard/dashboard')
            .then(m => m.Dashboard)
},
{
    path: 'employees',
    loadComponent: () =>
        import('./features/employees/pages/employee-list/employee-list')
            .then(m => m.EmployeeList)
},
{
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full'
}];
