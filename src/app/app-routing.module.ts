import {NgModule} from '@angular/core';
import {Routes, RouterModule} from '@angular/router';
import {MainComponent} from '@modules/main/main.component';
import {BlankComponent} from '@pages/blank/blank.component';
import {LoginComponent} from '@modules/login/login.component';
import {ProfileComponent} from '@pages/profile/profile.component';
import {RegisterComponent} from '@modules/register/register.component';
import {DashboardComponent} from '@pages/dashboard/dashboard.component';
import {AuthGuard} from '@guards/auth.guard';
import {NonAuthGuard} from '@guards/non-auth.guard';
import {ForgotPasswordComponent} from '@modules/forgot-password/forgot-password.component';
import {RecoverPasswordComponent} from '@modules/recover-password/recover-password.component';
import {SubMenuComponent} from '@pages/main-menu/sub-menu/sub-menu.component';
import {CalendarComponent} from '@pages/calendar/calendar/calendar.component';
import {KanbanComponent} from '@pages/kanban/kanban/kanban.component';
import {SuggestionComponent} from "@pages/suggestion/suggestion.component";
import { co } from '@fullcalendar/core/internal-common';
import path from 'path';
import { PetsManagementComponent } from '@pages/pets/pets-management/pets-management.component';
import { PetHealthComponent } from '@pages/health/pet-health/pet-health.component';
import { PetsRecordComponent } from '@pages/pets/pets-record/pets-record.component';

const routes: Routes = [
    {
        path: '',
        component: MainComponent,
        canActivate: [AuthGuard],
        canActivateChild: [AuthGuard],
        children: [
            {
                path: 'profile',
                component: ProfileComponent
            },
            {
              path: 'suggestion',
              component: SuggestionComponent
            },
            {
                path: 'blank',
                component: BlankComponent
            },
            {
                path: 'sub-menu-1',
                component: SubMenuComponent
            },
            {
                path: 'sub-menu-2',
                component: BlankComponent
            },
            {
                path: 'calendar',
                component: CalendarComponent
            },
            {
              path: 'dashboard',
              component: DashboardComponent
            },
            {
                path: 'pets',
                children: [
                    {
                        path: 'pets-management',
                        component: PetsManagementComponent
                    },
                    {
                        path: 'pets-record',
                        component: PetsRecordComponent
                    }
                ]
            },
            {
                path: 'pet-health',
                component: PetHealthComponent
            },
            {
                path: '',
                component: DashboardComponent
            }
          ]
    },
    {
        path: 'kanban',
        component: MainComponent,
        canActivate: [AuthGuard],
        children: [{path: '', component: KanbanComponent}]
    },
    {
        path: 'registCampaign',
        component: LoginComponent,
        canActivate: [NonAuthGuard]
    },
    {
        path: 'login',
        component: LoginComponent,
        canActivate: [NonAuthGuard]
    },
    {
        path: 'register',
        component: RegisterComponent,
        canActivate: [NonAuthGuard]
    },
    {
        path: 'forgot-password',
        component: ForgotPasswordComponent,
        canActivate: [NonAuthGuard]
    },
    {
        path: 'recover-password',
        component: RecoverPasswordComponent,
        canActivate: [NonAuthGuard]
    },
    {path: '**', redirectTo: ''}
];

@NgModule({
    imports: [RouterModule.forRoot(routes, {})],
    exports: [RouterModule]
})
export class AppRoutingModule {}
