import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Tweet } from '../models/Tweet';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class TweetsService {

  constructor(private http: HttpClient,private auth:AuthService) { }
  users: any;
  username:string | undefined=this.auth.getUsername();
  //a=this.auth.getToken
  baseUrl9090="http://localhost:9090"
  //baseUrl9090="http://3.208.90.203:9090"
  //baseUrl8081="http://3.238.31.203:8081"
  baseUrl8081="http://localhost:8081"
  httpOptions = {
    headers: new HttpHeaders({
     'Content-Type': 'application/json',
     'Authorization': `Bearer ${this.auth.getToken()}`
    }),
   //withCredentials: true
  };

  httpOptions1={
    headers: new HttpHeaders({
     'Content-Type': 'application/json',
     'Authorization': `${this.auth.getToken()}`
    })
    
  };
  httpOptions2:Object={
    headers: new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `${this.auth.getToken()}`
     }),
    
  } 
  

  ngOnInit(){//:Observable<any> {
    //let res=
   /* console.log("tweet service ng oninit");
    let res= this.http.get("http://localhost:9090/api/v1.0/tweets/users/all",this.httpOptions);
    
    res.subscribe({next: data=>{this.users=data;console.log(data);}});
    return res;*/
  }
  getAllTweets():Observable<any>{
    //console.log("username: "+this.username);
    let n=localStorage.getItem('username');
    //let url=`http://localhost:8081/${this.auth.getUsername()}`;
    //console.log('name '+n);
    let url=this.baseUrl8081+`/${n}`;
    return this.http.get<any>(url,this.httpOptions1);
  }
  getAllUsers(){//:Observable<any>{
    //console.log("getting all users "+this.httpOptions1.headers);
     let res= this.http.get(this.baseUrl9090+"/api/v1.0/tweets/users/all",this.httpOptions);
   // return res.subscribe((data)=>this.users=data);
   return res;
    }

    addPost(tweet:Tweet){
      tweet.userLoginId=localStorage.getItem('username');
      //console.log(this.auth.getToken());
      //console.log("service add post "+tweet.userLoginId);
      let n=localStorage.getItem('username');
      let url=this.baseUrl8081+`/${n}/add`;
      let res=this.http.post(url,tweet,this.httpOptions2);
      return res;
    }
    deleteTweet(tweetId:any){
      let n=localStorage.getItem('username');

      let url=this.baseUrl8081+`/${n}/delete/${tweetId}`;
      let res=this.http.post(url,tweetId,this.httpOptions2);
      return res;
    }
    updatePost(tweet:Tweet){
      let n=localStorage.getItem('username');

      let url=this.baseUrl8081+`/${n}/update/${tweet.tweetId}`;
      let res=this.http.post(url,tweet,this.httpOptions2);
      return res;
    }
    getOtherUserTweets():Observable<any>{
      let n=localStorage.getItem('otherUser');
      //let url=`http://localhost:8081/${this.auth.getUsername()}`;
      //console.log('other user name '+n);
      let url=this.baseUrl8081+`/${n}`;
      return this.http.get<any>(url,this.httpOptions1);
    }
    like(tweetId:any):Observable<any>{
      let n=localStorage.getItem('otherUser');
      //let url=`http://localhost:8081/${this.auth.getUsername()}`;
      //console.log('other user name '+n);
      let url=this.baseUrl8081+`/${n}/like/${tweetId}`;
      return this.http.post<any>(url,this.httpOptions);
    }
    reply(tweetId:any,comment:any){
      let n=localStorage.getItem('otherUser');
      //let url=`http://localhost:8081/${this.auth.getUsername()}`;
      //console.log('comment '+comment);
      let url=this.baseUrl8081+`/${n}/reply/${tweetId}`;
      return this.http.post<any>(url,{tweetId,comment},this.httpOptions1);
    }
    getReplies(tweetId:any){
      let n=localStorage.getItem('otherUser');
      //let url=`http://localhost:8081/${this.auth.getUsername()}`;
      //console.log('comment '+comment);
      let url=this.baseUrl8081+`/${n}/AllReplies/${tweetId}`;
      return this.http.get<any>(url,this.httpOptions2);
    }
}
