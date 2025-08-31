import { Component } from '@angular/core';
import { DUMMY_USERS } from '../dummy-user';

const randomNumber=Math.floor(Math.random()*DUMMY_USERS.length)

@Component({
  selector: 'app-user',
  standalone:true,
  imports: [],
  templateUrl: './user.component.html',
  styleUrl: './user.component.css'
})
export class UserComponent {
selectedUsers=DUMMY_USERS[randomNumber]

get imagePath(){
  return '../../assets/images/profile-images/'+this.selectedUsers.avatar
}

userClick(){
const randomNumber=Math.floor(Math.random()*DUMMY_USERS.length)
this.selectedUsers=DUMMY_USERS[randomNumber];
}
}
