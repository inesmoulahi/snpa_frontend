import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { AdminComponent } from './components/admin/admin.component';
import { EmployeComponent } from './components/employe/employe.component';
import { ClientManagementComponent } from './admin/client-management/client-management.component';
import { ArticleManagementComponent } from './admin/article-management/article-management.component';

const routes: Routes = [
  { path: '', component: LoginComponent },
  { path: 'admin', component: AdminComponent },
  { path: 'admin/articles', component: ArticleManagementComponent },
  { path: 'admin/clients', component: ClientManagementComponent },
  { path: '', redirectTo: 'admin', pathMatch: 'full' },
  { path: 'employe', component: EmployeComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
