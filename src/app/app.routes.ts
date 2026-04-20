import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { AdminDashboardComponent } from './pages/admin/admin-dashboard/admin-dashboard.component';
import { UserDashboardComponent } from './pages/user/user-dashboard/user-dashboard.component';
import { HomeComponent } from './pages/home/home.component';
import { adminGuard } from './services/guards/admin.guard';
import { normalGuard } from './services/guards/normal.guard';
import { ProfileComponent } from './pages/profile/profile.component';
import { WelcomeComponent } from './pages/admin/welcome/welcome.component';
import { SignupComponent } from './pages/signup/signup.component';
import { PagenotfoundComponent } from './pages/pagenotfound/pagenotfound.component';
import { OauthCallbackComponent } from './pages/oauth-callback/oauth-callback.component';
import { SettingsComponent } from './pages/settings/settings.component';
import { ForgotPasswordComponent } from './pages/forgot-password/forgot-password.component';
import { UpdateUserComponent } from './pages/update-user/update-user.component';
import { PublicProfileComponent } from './pages/public-profile/public-profile.component';

export const routes: Routes = [
    {
        path:'',
        component:HomeComponent,
        pathMatch:'full'
    },
    {
        path:'signup',
        component:SignupComponent,
        pathMatch:'full'
    },
    {
        path:'login',
        component:LoginComponent,
        pathMatch:'full'
    },
    {
        path:'login-callback',  //from oauth2successhandler!
        component:OauthCallbackComponent,
        pathMatch:'full'
    },
    {
        path:'forgot-password',
        component:ForgotPasswordComponent,
        pathMatch:'full'
    },
    {
        path:'public/:uid',
        component:PublicProfileComponent,
        pathMatch:'full'
    },
    {
        path:'admin',
        component:AdminDashboardComponent,
        canActivate:[adminGuard],
        children:[ 
            { 
                path:'',
                component:WelcomeComponent
            },
            {
                path:'profile',
                component:ProfileComponent,
            },
            {
                path:'settings',
                component:SettingsComponent
            },
            {
                path:'update-user',
                component:UpdateUserComponent
            }
        ] 
    },
    {
        path:'user',
        component:UserDashboardComponent,
        canActivate:[normalGuard],
        children:[
            {
                path:'profile',
                component:ProfileComponent
            },
            {
                path:'settings',
                component:SettingsComponent
            },
            {
                path:'update-user',
                component:UpdateUserComponent
            }
        ]

    },
    {
        path: '**',
       // redirectTo: '',  // redirect to home page ---- accepts url as string 
        component:PagenotfoundComponent, 
       pathMatch: 'full'
    }
];
