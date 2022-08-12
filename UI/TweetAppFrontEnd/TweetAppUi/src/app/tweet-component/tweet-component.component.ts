import { Component, NgModule, OnInit } from '@angular/core';
import { TweetsService } from '../services/tweets.service';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { User } from '../models/User';
import { Tweet } from '../models/Tweet';
import {formatDate } from '@angular/common';


@Component({
  selector: 'app-tweet-component',
  templateUrl: './tweet-component.component.html',
  template: `<div id='element'>
            <span class="e-avatar e-avatar-xlarge"></span>
            <span class="e-avatar e-avatar-large"></span>
            <span class="e-avatar"></span>
            <span class="e-avatar e-avatar-small"></span>
            <span class="e-avatar e-avatar-xsmall"></span>
    </div>`,
  styleUrls: ['./tweet-component.component.css']
})
export class TweetComponentComponent implements OnInit {
  
  
  constructor(private tweetService: TweetsService,private router:Router,private auth:AuthService) { }

  users: any;
  tweets:any
  tweet=new Tweet();
  postTweet=new Tweet();
  public static tid=300;
  msg: any
  firstName:any=localStorage.getItem('fn');
  //dataSource:number[]= [];  
 
  flag:boolean=false
 today=new Date();
 jstoday='';
 b:boolean=true;
  ngOnInit(): void {
    //let res=this.tweetService.ngOnInit();
    //res.subscribe((data)=>this.users=data);
    
    this.jstoday = formatDate(this.today, 'dd-MM-yyyy hh:mm:ss a', 'en-US', '+0530')

    let res=this.tweetService.getAllTweets();

    //this.getAllUsers();
    
    res.subscribe(
  
        (data: any[])=>{
          this.tweets=data;
          if(data.length==0)
           this.msg="No Posts To display";
        },
       // (error)=>{this.msg=error;console.log("error "+error);}
        );
       // let res1=this.tweetService.getAllUsers();
        //res1.subscribe((data)=>this.users=data);
        
}
editable = false;

onToggle(tweetId:any) {
   this.b=!this.b;
  this.editable = !this.editable;
}
onDelete(tweetId:any){
  //console.log(tweetId);
  this.tweetService.deleteTweet(tweetId).subscribe((data)=>{});
  window.location.reload();
}

  getAllTweets():any{
    let res=this.tweetService.getAllTweets();
   return res;
    //res.subscribe((data)=>{this.tweets=data;console.log(this.tweets);});
  }
  
  onLogout(){
    this.auth.logout();
  }
  getAllUsers(){
    this.flag=true;
    console.log("users: "+this.users);
    //this.dataSource.push(this.dataSource.length);
    let res=this.tweetService.getAllUsers();
    res.subscribe((data)=>{this.users=data;});
    
    
  }
  addPost(){
    
    this.postTweet.tweetId=this.jstoday+localStorage.getItem('username');
    //console.log("add post method "+this.tweet);
    this.tweetService.addPost(this.postTweet).subscribe((data)=>{});
    window.location.reload();
  }
  
  updatedTweet="updated tweet"
  changeValue(v:any){
    //console.log("onn change "+v)
   this.updatedTweet=v;
  }
  updatePost(tid:any){
    //this.b=false;
    //console.log(tid);
    this.tweet.tweetId=tid;
    this.tweet.tweet=this.updatedTweet;
    this.tweet.userLoginId=localStorage.getItem('username');

    //this.tweet.tweet=this.updatedTweet;
    //console.log("updated tweet "+this.updatedTweet);
  this.tweetService.updatePost(this.tweet).subscribe((data)=>{});
  window.location.reload();
  }
  otherUser(otherloginId:any){
    localStorage.setItem('otherUser',otherloginId);
    //console.log(localStorage.getItem('otherUser'));
  }
}
