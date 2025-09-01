import { Component, computed, signal } from '@angular/core';
import { DUMMY_USERS } from '../dummy-user';
import { NgIf } from '@angular/common';

const randomNumber=Math.floor(Math.random()*DUMMY_USERS.length)

@Component({
  selector: 'app-user',
  standalone:true,
  imports: [],
  templateUrl: './user.component.html',
  styleUrl: './user.component.css'
})
export class UserComponent {
show=false
selectedUsers=signal(DUMMY_USERS[randomNumber])  

// get imagePath(){
//   return '../../assets/images/profile-images/'+this.selectedUsers.avatar
// }
imagePath=computed(()=>'../../assets/images/profile-images/'+this.selectedUsers().avatar)

userClick(){
const randomNumber=Math.floor(Math.random()*DUMMY_USERS.length)
this.selectedUsers.set(DUMMY_USERS[randomNumber])
}
}
