import { Component } from '@angular/core';
import { HeaderComponent } from './header/header.component';
import { UserInputComponent } from "./user-input/user-input.component";
import { CountComponent } from "./count/count.component";

@Component({
  selector: 'app-root',
  imports: [HeaderComponent, UserInputComponent, CountComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'first-angular-project';


  calculateInvestmentResults(data:{
    currentSavings:number,
    yearlyContribution:number,
    expectedReturn:number,
    duration:number
  }){
    console.log(data);
  }
}
