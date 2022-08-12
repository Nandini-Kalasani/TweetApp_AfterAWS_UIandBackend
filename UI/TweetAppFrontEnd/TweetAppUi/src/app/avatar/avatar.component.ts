import { Component, OnInit } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { TweetsService } from '../services/tweets.service';

@Component({
  selector: 'app-avatar',
  templateUrl: './avatar.component.html',
  styleUrls: ['./avatar.component.css']
})
export class AvatarComponent implements OnInit {

  constructor(private auth:AuthService) { }
  name: any
  ngOnInit(): void {
    this.name=localStorage.getItem('fn');
    //console.log("fn "+this.name);
  }

}
