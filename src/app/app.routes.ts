import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { LoginComponent } from './auth/login/login.component';
import { RegisterComponent } from './auth/register/register.component';
import { StudentDashboardComponent } from './dashboard/student/student-dashboard.component';
import { AdminDashboardComponent } from './dashboard/admin/admin-dashboard.component';
import { EventsComponent } from './events/events.component';
import { ClubsComponent } from './clubs/clubs.component';
import { AboutComponent } from './about/about.component';
import { authGuard } from './guards/auth.guard';
import { roleGuard } from './guards/role.guard';

export const routes: Routes = [
    { path: '', component: HomeComponent },
    { path: 'login', component: LoginComponent },
    { path: 'register', component: RegisterComponent },
    { path: 'events', component: EventsComponent },
    { path: 'clubs', component: ClubsComponent },
    { path: 'about', component: AboutComponent },
    {
        path: 'dashboard/student',
        component: StudentDashboardComponent,
        canActivate: [authGuard, roleGuard('student')]
    },
    {
        path: 'dashboard/admin',
        component: AdminDashboardComponent,
        canActivate: [authGuard, roleGuard('admin')]
    },
    { path: '**', redirectTo: '' }
];
