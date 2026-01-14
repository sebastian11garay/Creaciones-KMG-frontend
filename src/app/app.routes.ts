import { Routes } from '@angular/router';
import { Home } from './features/pages/home/home';
import { Login } from './features/pages/login/login';
import { Register } from './features/pages/register/register';
import { Error } from './features/pages/error/error';
import { ProducList } from './features/pages/products/product-list/produc-list';
import { ProducEditForm } from './features/pages/products/product-edit-form/produc-edit-form';
import { ProducNewForm } from './features/pages/products/product-new-form/produc-new-form';

export const routes: Routes = [
    {path: '' , component:Home},
    {path: 'login', component:Login},
    {path:'register', component:Register},
    {path:'4041', component:Error},
    {path:'404', component:Error},
    {path:'product-list', component:ProducList},
    {path:'product-edit-form', component:ProducEditForm},
    {path:'product-new-form', component:ProducNewForm},
    {path:'', redirectTo: 'home',pathMatch:'full'},
    {path:'**', redirectTo:'404',pathMatch:'full'}

];
