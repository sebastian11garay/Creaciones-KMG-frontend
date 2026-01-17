import { Routes } from '@angular/router';
import { Home } from './features/pages/home/home';
import { Login } from './features/pages/login/login';
import { Register } from './features/pages/register/register';
import { Error } from './features/pages/error/error';
import { ProducList } from './features/pages/products/product-list/produc-list';
import { ProducEditForm } from './features/pages/products/product-edit-form/produc-edit-form';
import { ProducNewForm } from './features/pages/products/product-new-form/produc-new-form';
import { UserList } from './features/pages/users/user-list/user-list';
import { UserNewForm } from './features/pages/users/user-new-form/user-new-form';
import { UserEditForm } from './features/pages/users/user-edit-form/user-edit-form';
import { CategoryList } from './features/pages/categories/category-list/category-list';
import { CategoryNewForm } from './features/pages/categories/category-new-form/category-new-form';
import { CategoryEditForm } from './features/pages/categories/category-edit-form/category-edit-form';

export const routes: Routes = [
    {path: '' , component:Home},
    {path: 'login', component:Login},
    {path:'register', component:Register},
    {path:'4041', component:Error},
    {path:'404', component:Error},
    {path: 'dashboard/users', component: UserList},
    {path: 'dashboard/categories', component: CategoryList},
    {path: 'dashboard/user/new', component: UserNewForm},
    {path: 'dashboard/category/new', component: CategoryNewForm},
    {path: 'dashboard/users/edit/:id', component: UserEditForm},
    {path: 'dashboard/category/edit/:id', component: CategoryEditForm},
    
    {path:'', redirectTo: 'home',pathMatch:'full'},
    {path:'**', redirectTo:'404',pathMatch:'full'}

];
