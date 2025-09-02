import { Component, signal } from '@angular/core';
import { LifecycleComponent } from '../lifecycle/lifecycle.component';
import { NgIf } from "@angular/common";

@Component({
  selector: 'app-count',
  imports: [LifecycleComponent, NgIf],
  templateUrl: './count.component.html',
  styleUrl: './count.component.css'
})
export class CountComponent {
  count = signal(0);
  increment() {
    this.count.update(n => n + 1)
  }
  decrement() {
    this.count.update(n => n - 1)
  }
  reset() {
    this.count.set(0)
  }
}
