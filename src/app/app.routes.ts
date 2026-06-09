import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';
import { adminGuard } from './guards/admin.guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home').then(m => m.HomeComponent)
  },
  {
    path: 'login',
    loadComponent: () => import('./pages/login/login').then(m => m.LoginComponent)
  },
  {
    path: 'register',
    loadComponent: () => import('./pages/register/register').then(m => m.RegisterComponent)
  },
  {
    path: 'teams',
    loadComponent: () => import('./pages/teams/teams').then(m => m.TeamsComponent),
    canActivate: [authGuard]
  },
  {
    path: 'results',
    loadComponent: () => import('./pages/results/results').then(m => m.ResultsComponent),
    canActivate: [authGuard]
  },
  {
    path: 'admin/dashboard',
    loadComponent: () => import('./pages/admin/dashboard/dashboard').then(m => m.DashboardComponent),
    canActivate: [adminGuard]
  },
  {
    path: 'admin/manage-teams',
    loadComponent: () => import('./pages/admin/manage-teams/manage-teams').then(m => m.ManageTeamsComponent),
    canActivate: [adminGuard]
  },
  {
    path: 'admin/users',
    loadComponent: () => import('./pages/admin/view-users/view-users').then(m => m.ViewUsersComponent),
    canActivate: [adminGuard]
  },
  {
    path: 'admin/votes',
    loadComponent: () => import('./pages/admin/view-votes/view-votes').then(m => m.ViewVotesComponent),
    canActivate: [adminGuard]
  },
  {
    path: '**',
    redirectTo: ''
  }
];
