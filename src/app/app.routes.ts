import { Routes } from '@angular/router';
import { Notfound } from './shared/components/notfound/notfound';
import { authGuard } from './core/guards/auth-guard';
import { backloginGuard } from './core/guards/backlogin-guard';

export const routes: Routes = [
 {
    path: '',
    redirectTo: '/auth/login',
    pathMatch: 'full',
  },
  {
    path: 'auth/login',
    canActivate:[backloginGuard],
    loadComponent: () =>
      import('./pages/auth/login/login').then(m => m.Login),
  },
  {
    path: 'change-password',
    canActivate:[backloginGuard],
    loadComponent: () =>
      import('./pages/auth/changepassword/changepassword').then(m => m.Changepassword),
  },
  {path:'dashboard',canActivate:[authGuard],loadComponent:()=>import('./pages/dashboard/dashboard').then(m=>m.Dashboard)},
  {path:'pending-clients',canActivate:[authGuard],loadComponent:()=>import('./pages/pendingclient/pendingclients/pendingclients').then(m=>m.Pendingclients)},
  {path:'details-client/:id',canActivate:[authGuard],loadComponent:()=>import('./pages/pendingclient/detailsclient/detailsclient').then(m=>m.Detailsclient)},
  {path:'for-limit',canActivate:[authGuard],loadComponent:()=>import('./pages/forlimit/forlimit').then(m=>m.Forlimit)},
  {path:'instance',canActivate:[authGuard],loadComponent:()=>import('./pages/instance/instance').then(m=>m.Instance)},
  {path:'corporate',canActivate:[authGuard],loadComponent:()=>import('./pages/corporate/corporate').then(m=>m.Corporate)},
  {path:'pending-checker',canActivate:[authGuard],loadComponent:()=>import('./pages/checker/checker').then(m=>m.Checker)},
  {path:'details-checker/:id',canActivate:[authGuard],loadComponent:()=>import('./pages/detailschecker/detailschecker').then(m=>m.Detailschecker)},
  {
    path: '**',component:Notfound,title:'404 Not Found',
 
  },
];
