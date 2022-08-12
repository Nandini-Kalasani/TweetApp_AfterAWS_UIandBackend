import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { HttpHeaders } from '@angular/common/http';
import { AuthService } from '../services/auth.service';
@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  constructor(private auth:AuthService){

  }
  
  ngOnInit():void{


  }
  /*users: any;
  httpOptions = {
    headers: new HttpHeaders({
     'Content-Type': 'application/json',
     'Authorization': 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJuYW5kaW5pa2FsYXNhbmlAZ21haWwuY29tIiwiZXhwIjoxNjU4MjQ0MjU3LCJpYXQiOjE2NTgyMDgyNTd9.jjtbnCvsSDf1Fz1ORYZqK39IuNUbALIoZE5Egk_A31E'
    }),
   withCredentials: true
  };
  constructor(private http: HttpClient) { }

  ngOnInit(): void {
    let res=this.http.get("http://localhost:9090/api/v1.0/tweets/users/all",this.httpOptions);
    res.subscribe({next: data=>this.users=data});
  }
*/


}
