import { Component, OnInit } from '@angular/core';
import { TweetsService } from '../services/tweets.service';

@Component({
  selector: 'app-all-users',
  templateUrl: './all-users.component.html',
  styleUrls: ['./all-users.component.css']
})
export class AllUsersComponent implements OnInit {

  users:any;
  constructor(private tweetService:TweetsService) { }

  ngOnInit(): void {
    this.getAllUsers();
  }

flag:boolean=false
  getAllUsers(){
    //let res=this.tweetService.getAllUsers();
    this.flag=true;
    let res=this.tweetService.getAllUsers();
    res.subscribe({next:(data:any)=>{this.users=data;}});
  }
  otherUser(otherloginId:any){
    localStorage.setItem('otherUser',otherloginId);
    //console.log(localStorage.getItem('otherUser'));
  }
}
