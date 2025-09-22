import { Routes } from '@angular/router';
import { HomeComponent } from '../home/home.component';
import { UserFormComponent } from './user-form.component';
import { UserDetailComponent } from '../user-detail/user-detail.component';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  { path: 'user/:id', component: UserDetailComponent },
  { path: 'user-form', component: UserFormComponent },
  { path: 'user-form/:id', component: UserFormComponent },
  { path: '**', redirectTo: 'home' }
];