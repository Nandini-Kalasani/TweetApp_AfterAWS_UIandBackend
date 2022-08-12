import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { User } from '../models/User';
import { AuthService } from '../services/auth.service';
import { TweetsService } from '../services/tweets.service';
import { TweetComponentComponent } from '../tweet-component/tweet-component.component';


@Component({
  selector: 'app-navigation',
  templateUrl: './navigation.component.html',
  styleUrls: ['./navigation.component.css']
})
export class NavigationComponent implements OnInit {

  constructor(private auth:AuthService,private tweetService:TweetsService,private router:Router) { }
   users?: any;
   username=localStorage.getItem('username');
   //tweetComp=new TweetComponentComponent(this.tweetService,this.router,this.auth);
  ngOnInit(): void {
    //this.getAllUsers();
  
  }
  onLogout(){
    
    this.auth.logout();
  
    //this.tweetComp.getAllTweets();
  }
  flag:boolean=false
  getAllUsers(){
    //let res=this.tweetService.getAllUsers();
    this.flag=true;
    let res=this.tweetService.getAllUsers();
    //res.subscribe({next:(data:any)=>{this.users=data;console.log(data);}});
    this.router.navigateByUrl('/api/v1.0/tweets/users/all');
  }
  otherUser(otherloginId:any){
    localStorage.setItem('otherUser',otherloginId);
    //console.log(localStorage.getItem('otherUser'));
  }

}
