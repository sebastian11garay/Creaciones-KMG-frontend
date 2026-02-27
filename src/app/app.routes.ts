import { Routes } from '@angular/router';
import { Home } from './features/pages/home/home';
import { Login } from './features/pages/login/login';
import { Register } from './features/pages/register/register';
import { Error } from './features/pages/error/error';
import { Dashboard } from './features/pages/dashboard/dashboard';
import { ProducList } from './features/pages/products/product-list/produc-list';
import { ProducNewForm } from './features/pages/products/product-new-form/produc-new-form';
import { UserList } from './features/pages/users/user-list/user-list';
import { UserNewForm } from './features/pages/users/user-new-form/user-new-form';
import { UserEditForm } from './features/pages/users/user-edit-form/user-edit-form';
import { CategoryList } from './features/pages/categorys/category-list/category-list';
import { CategoryNew } from './features/pages/categorys/category-new/category-new';
import { CategoryEdit } from './features/pages/categorys/category-edit/category-edit';
import { authGuard } from './core/guards/auth-guard';

export const routes: Routes = [
    { path: 'home', component: Home },
    { path: 'login', component: Login },
    { path: 'register', component: Register },
    { path: '404', component: Error },
    { path: 'dashboard', component: Dashboard, canActivate: [authGuard] },
    { path: 'dashboard/products', component: ProducList },
    { path: 'dashboard/product/new', component: ProducNewForm },
    { path: 'dashboard/product/edit/:id', component: ProducNewForm },
    { path: 'dashboard/category', component: CategoryList },
    { path: 'dashboard/category/new', component: CategoryNew },
    { path: 'dashboard/category/edit/:id', component: CategoryEdit },
    { path: 'dashboard/users', component: UserList },
    { path: 'dashboard/user/new', component: UserNewForm },
    { path: 'dashboard/user/edit/:id', component: UserEditForm },
    { path: '', redirectTo: 'home', pathMatch: 'full' },
    { path: '**', redirectTo: '404', pathMatch: 'full' }
];
