import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { HttpHeaders } from '@angular/common/http';

import { Observable, throwError } from 'rxjs';
import { catchError, retry } from 'rxjs/operators';

import { User } from '../models/User';
@Injectable({
  providedIn: 'root'
})
export class RegisterServiceService {

  User=new User();
  success = '';
  baseUrl9090="http://localhost:9090"
  //baseUrl9090="http://3.208.90.203:9090"
  msg: any;
   httpOptions:Object = {

    headers: new HttpHeaders({
        'Content-Type': 'application/json'
    }),
    responseType: 'text'
 }
  constructor(private http: HttpClient) { 

  }
  submitted=false;
  onSubmit(user: User) {
    this.submitted = true;

    // stop here if form is invalid
    //if (this.registerForm.invalid) {
      //return;
   // }
     console.log("on submit method");
    this.success = JSON.stringify(user);//JSON.stringify(this.registerForm.value);
    //console.log(this.success);
    return this.http.post<any>(this.baseUrl9090+"/api/v1.0/tweets/register",this.success,this.httpOptions)
    
    //const text= await res.text();
  }
}
