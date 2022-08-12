import { Observable, of, throwError } from 'rxjs';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';

//import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  s?:string;
  logUsername?:string;
  
  baseUrl9090="http://localhost:9090"
  //baseUrl9090="http://3.208.90.203:9090"
   httpOptions:Object={

    headers: new HttpHeaders({
        'Content-Type': 'application/json',
        //'Access-Control-Allow-Origin': '*'
        //observe: 'response'
    }),
    responseType: 'text',
   // observe: 'response'
 }
 httpOptions1 = {
  headers: new HttpHeaders({
   'Content-Type': 'application/json',
   'Authorization': `Bearer ${this.getToken()}`
  }),
 withCredentials: true
};

  constructor(private router: Router,private http:HttpClient) {}

  setToken(token: string): void {
    let t1=token.substr(10);
    let t=t1.slice(0,-2);
    localStorage.setItem('token', t);
  }

  getToken(): string | null {
    //console.log(localStorage.getItem('token'));
    return localStorage.getItem('token');
  }

  isLoggedIn() {
    //console.log("it is isloggedin "+this.getToken()!==null)
    return this.getToken() !== null;
  }
  setUsername(name:string){
    //let n=name.slice(0,-10);
    localStorage.setItem('username',name);
    let fn=name.slice(0,-10);
    localStorage.setItem('fn',fn);
    this.s=name;

    //console.log("username from set username: "+this.s);
  }
  getUsername(): string | undefined{
    return this.s;
  }

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    localStorage.removeItem('otherUser');
    localStorage.removeItem('fn');
    //this.router.navigate(['login']);
    this.router.navigate(['login'])
  .then(() => {
    window.location.reload();
  });
  }

  login({loginId, password }: any): Observable<any> {
  
    //console.log(loginId+" "+password);
    this.logUsername=loginId;
  return  this.http.post(this.baseUrl9090+"/token",{loginId,password},this.httpOptions)
  
  /*res.pipe(map(data => {
      
    console.log("Here will be return response code Ex :200", data);
  }));*/
 //return res;
    /*if (email === 'admin@gmail.com' && password === 'admin123') {
      this.setToken('abcdefghijklmnopqrstuvwxyz');
      return of({ name: 'Tarique Akhtar', email: 'admin@gmail.com' });
    }
    return throwError(new Error('Failed to login'));
  }*/
}
forgot({loginId,newPwd}:any):Observable<any>{
   //console.log(loginId+" "+newPwd);
  
   return this.http.post<any>(this.baseUrl9090+"/api/v1.0/tweets/forgot",{loginId,newPwd},this.httpOptions);
}

}
