import { Routes } from '@angular/router';
import { HomeComponent } from './component/home/home.component';
import { UserDetailComponent } from './component/user-detail/user-detail.component';
import { UserFormComponent } from './component/user-form/user-form.component';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  { path: 'user/:id', component: UserDetailComponent },
  { path: 'user-form', component: UserFormComponent },
  { path: 'user-form/:id', component: UserFormComponent },
  { path: '**', redirectTo: 'home' }
];
