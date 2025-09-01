import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-user-input',
  imports: [FormsModule],
  templateUrl: './user-input.component.html',
  styleUrl: './user-input.component.css',
})
export class UserInputComponent {
 @Output() calculate=new EventEmitter<
 {
    currentSavings:number,
    yearlyContribution:number,
    expectedReturn:number,
    duration:number
  }
 >();
  currentSavings = '';
  yearlyContribution = '';
  expectedReturn = '' ;
  duration = '';

  onSubmit() {
    console.log(this.currentSavings);
    this.calculate.emit({
      currentSavings: +this.currentSavings,
      yearlyContribution: +this.yearlyContribution,
      expectedReturn: +this.expectedReturn,
      duration: +this.duration
    })
  }

}
