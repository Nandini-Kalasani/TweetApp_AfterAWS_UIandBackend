import { Component, ElementRef, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { FormControl } from '@angular/forms';
import { Observable } from 'rxjs';
import { User } from '../models/User';
import { TweetsService } from '../services/tweets.service';



@Component({
  selector: 'app-search-bar',
  templateUrl: './search-bar.component.html',
  styleUrls: ['./search-bar.component.css']
})
export class SearchBarComponent implements OnInit {

  
  users?: any;
  userNotFound?:any;
  name:any
  user?:User;
  constructor(private tweetService:TweetsService) { }
  
  @ViewChild('autocompleteInput') autocompleteInput?: ElementRef;
  @Output() onSelectedOption = new EventEmitter();
  ngOnInit():void {
   this.getAllUsers();
  }
  getAllUsers(){
    
    //console.log("users: "+this.users);
    //this.dataSource.push(this.dataSource.length);
    let res=this.tweetService.getAllUsers();
    res.subscribe((data)=>{this.users=data;});
  }
 onSearch(){
   this.userNotFound=undefined
   if(this.users.length!==undefined){
     for(let u of this.users){
       if(u.firstName==this.name){
        
        this.user=u;
        //console.log("user= "+this.user?.firstName);
        break;
       }
     }
     if(this.user===undefined){
        this.userNotFound="User not found"
        console.log(this.userNotFound);
     }
   }
   else
    this.userNotFound="please enter user name to search"
 }
  
 otherUser(otherloginId:any){
  localStorage.setItem('otherUser',otherloginId);
  console.log(localStorage.getItem('otherUser'));
}
  
}


