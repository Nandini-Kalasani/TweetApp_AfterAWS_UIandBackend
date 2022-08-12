import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AppComponent } from './app.component';

import { LoginComponent } from './login/login.component';
import { HomeComponent } from './home/home.component';
import { RegisterComponent } from './register/register.component';
import { TweetComponentComponent } from './tweet-component/tweet-component.component';
import { AuthGuard } from './Guard/auth.guard';
import { OtherUserComponent } from './other-user/other-user.component';
import { AllUsersComponent } from './all-users/all-users.component';

const routes: Routes = [
  
 
 {path: 'tweets', component: TweetComponentComponent},
 {path: 'api/v1.0/tweets/login', component: HomeComponent},
 {path: 'api/v1.0/tweets/register', component:RegisterComponent},
 {path: 'api/v1.0/tweets/all', component:TweetComponentComponent,canActivate: [AuthGuard]},
 {path: 'api/v1.0/tweets/tweets/allUsers', component:TweetComponentComponent,canActivate: [AuthGuard]},
 {path: 'api/v1.0/tweets/tweets/otheruser',component:OtherUserComponent,canActivate: [AuthGuard]},
 {path: 'api/v1.0/tweets' , component: HomeComponent},
 {path: 'api/v1.0/tweets/forgot' ,component:HomeComponent},
 {path: 'api/v1.0/tweets/users/all',component:AllUsersComponent,canActivate: [AuthGuard]},
 //{path: '',component:HomeComponent},
 {path: '', redirectTo:'api/v1.0/tweets',pathMatch:'full'}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
