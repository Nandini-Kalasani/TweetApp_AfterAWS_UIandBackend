import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {

  loginForm=new FormGroup({
    loginId:new FormControl('',Validators.required),
    password:new FormControl('',Validators.required),
  })
  forgot=new FormGroup({
    loginId:new FormControl('',Validators.required),
    newPwd:new FormControl('',Validators.required),
    //confirm:new FormControl('')
  })
  confirm?:any;
   error: any;
   loginUsername:any
   islogin:boolean=this.auth.isLoggedIn();
   forgotPwd:boolean=false;
  constructor(private auth:AuthService,private router:Router) {}

  ngOnInit(): void {
    
  }
  onLogout():void{
    this.auth.logout();
   }
  onSubmit(): void {
   if(this.loginForm.valid){
     //console.log(this.loginForm.value);
     //this.auth.setUsername(this.loginForm.value.loginId);
     this.loginUsername=this.loginForm.value.loginId;
     //console.log(this.auth.getToken());
    // if(this.auth.getToken()==null)
     //{
     this.auth.login(this.loginForm.value).subscribe((data)=>
     {
       this.auth.setToken(data);
       if(data!==null){
         this.auth.setUsername(this.loginForm.value.loginId);
       }
      
       this.router.navigateByUrl('/api/v1.0/tweets/all');
     },
     (error)=>{
       this.error="please check you credentials";
       //console.log(error);
       window.alert(this.error);
     }
     );
   /*}
   else
   {
     this.error="Please log out from current accout";
     console.log("sesion invalid");
   }*/

  }
}
onForgotPwd(){

  this.forgotPwd=!this.forgotPwd
}
updatePwd(){
  this.error=undefined
 if(this.forgot.valid)
 {
   
      this.auth.forgot(this.forgot.value).subscribe((data)=>{this.error=data;}/*,
      (error)=>{this.error=error;}*/);
      window.alert("password updated successfully");
   

 }
 else{
   this.error="please enter required fields"
   window.alert(this.error);
 }
}

}
