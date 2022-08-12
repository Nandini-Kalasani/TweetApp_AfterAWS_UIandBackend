import { Component, OnInit } from '@angular/core';
import { TweetsService } from '../services/tweets.service';

@Component({
  selector: 'app-other-user',
  templateUrl: './other-user.component.html',
  styleUrls: ['./other-user.component.css']
})
export class OtherUserComponent implements OnInit {

  constructor(private tweetService: TweetsService) { }
  otherTweets:any;
  msg:any
  flag?:boolean
  otherUserName=localStorage.getItem('otherUser');
  ngOnInit(): void {
    let res=this.tweetService.getOtherUserTweets();

    //this.getAllUsers();
    
    res.subscribe(
  
        (data: any[])=>{
          this.otherTweets=data;//console.log(this.otherTweets);
          if(data.length==0)
           this.msg="No Posts To display";
        },
       // (error)=>{this.msg=error;console.log("error "+error);}
        );
  }
  /*getOtherUserTweets(){
     this.tweetService.getOtherUserTweets().subscribe((data)=>this.otherTweets=data);
  }*/
  like(tweetId:any){
      this.tweetService.like(tweetId).subscribe();
      window.location.reload();
  }
  comment?:any
  changeValue(v:any){
    //console.log("onn change "+v)
   this.comment=v;
  }
  reply(tweetId:any){
     this.flag=true;
  }
  
  onComment(tweetId:any){
    this.tweetService.reply(tweetId,this.comment).subscribe(
    (error)=>this.msg=error
      );
      window.alert("Reply Added");
      window.location.reload();
  }
  replies:any;
  getReplies(tweetId:any){
    this.tweetService.getReplies(tweetId).subscribe(
      (data)=>this.replies=data
    )
  }
}
