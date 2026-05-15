import { Routes } from '@angular/router';
import { Home } from './features/home/home';
import { About } from './features/about/about';
import { Contact } from './features/contact/contact';

export const routes: Routes = [
  // Public pages - eagerly loaded
  { path: 'home', component: Home },
  { path: 'about', component: About },
  { path: 'contact', component: Contact },
  // Redirect
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },

  // Auth pages - NO header/footer
  {
    path: 'login',
    loadComponent: () => import('./features/auth/login/login').then((m) => m.Login),
  },
  {
    path: 'register',
    loadComponent: () => import('./features/auth/register/register').then((m) => m.Register),
  },

  // Pages WITH header/footer (inside Layout shell)
  {
    path: '',
    loadComponent: () => import('./layout/layout/layout').then((m) => m.Layout),
    children: [

      // Dashboard
      {
        path: 'dashboard',
        loadComponent: () => import('./features/dashboard/dashboard').then((m) => m.Dashboard),
      },

      // Users CRUD
      {
        path: 'users',
        loadComponent: () => import('./features/users/user-list/user-list').then((m) => m.UserList),
      },
      {
        path: 'users/add',
        loadComponent: () => import('./features/users/user-form/user-form').then((m) => m.UserForm),
      },
      {
        path: 'users/edit/:id',
        loadComponent: () => import('./features/users/user-form/user-form').then((m) => m.UserForm),
      },

      // Products CRUD
      {
        path: 'products',
        loadComponent: () =>
          import('./features/products/product-list/product-list').then((m) => m.ProductList),
      },
      {
        path: 'products/add',
        loadComponent: () =>
          import('./features/products/product-form/product-form').then((m) => m.ProductForm),
      },
      {
        path: 'products/edit/:id',
        loadComponent: () =>
          import('./features/products/product-form/product-form').then((m) => m.ProductForm),
      },
    ],
  },

  // Wildcard - always last
  {
    path: '**',
    redirectTo: 'home',
  },
];
