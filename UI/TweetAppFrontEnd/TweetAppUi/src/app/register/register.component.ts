import { Component, OnInit } from '@angular/core';
import { FormGroup,FormControl, Validators } from '@angular/forms';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { User } from '../models/User';
import { RegisterServiceService } from '../services/register-service.service';
@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {

constructor(private regService:RegisterServiceService){

}

User =new User();
msg='';
onSubmit(user:User){
  this.regService.onSubmit(user).subscribe((data)=>{this.msg=data;console.log(this.msg);},
  (error)=>this.msg="Please Enter valida data")//;console.log(msg);},(error)=>{console.error(error);});;
}
  //Service code

 /* User=new User();
  success = '';
  msg: any;
   httpOptions:Object = {

    headers: new HttpHeaders({
        'Content-Type': 'application/json'
    }),
    responseType: 'text'
 }*/

   /* httpOptions:Object = {
    headers: new HttpHeaders({
     'Content-Type': 'application/json',
     //'Authorization': 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJuYW5kaW5pa2FsYXNhbmlAZ21haWwuY29tIiwiZXhwIjoxNjU4MDc1OTQwLCJpYXQiOjE2NTgwMzk5NDB9.PxHVlG1L_CMPkhPSa-u0eqsEhv7B-oBVjrYwhNO9dG4'
    }),
   withCredentials: true,
   //observe: 'response',
   responseType: 'text'
  };*/
  /*registerForm = new FormGroup(
    {
      firstName: new FormControl('', [Validators.required]),
      lastName: new FormControl('', [Validators.required]),
      email: new FormControl('', [Validators.required, Validators.email]),
      loginId: new FormControl('',[Validators.required]),
      password: new FormControl('', [
        Validators.required,
        //Validators.minLength(8)
      ]),
      confirmPassword: new FormControl('', [Validators.required]),
      contactNumber: new FormControl('',Validators.required)
    },


  );*/

  /*submitted = false;

  constructor(private http: HttpClient) {}

  ngOnInit() {}


  onSubmit(user: User) {
    this.submitted = true;

     console.log("on submit method");
    this.success = JSON.stringify(user);//JSON.stringify(this.registerForm.value);
    console.log(this.success);
    this.http.post<any>("http://localhost:9090/api/v1.0/tweets/register",this.success,this.httpOptions).subscribe((data)=>{this.msg=data;console.log(this.msg);})//;console.log(msg);},(error)=>{console.error(error);});

  }*/

  
}
