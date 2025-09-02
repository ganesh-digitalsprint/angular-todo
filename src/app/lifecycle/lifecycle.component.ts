import { Component } from '@angular/core';

@Component({
  selector: 'app-lifecycle',
  imports: [],
  templateUrl: './lifecycle.component.html',
  styleUrl: './lifecycle.component.css'
})
export class LifecycleComponent {
  name="ganesh";
constructor(){
  console.log("Constructor called");
  this.name="krishna";
}

ngOnInit(){
  console.log("ngOnInit called");
  this.name="gaurav";
}

ngOnDestroy(){
  console.log("ngOnDestroy called");
}
}
