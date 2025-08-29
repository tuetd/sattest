import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-progress',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="relative h-4 w-full overflow-hidden rounded-full bg-edu-gray-100">
      <div 
        class="h-full bg-edu-blue transition-all duration-300 ease-in-out"
        [style.width.%]="value"
      ></div>
    </div>
  `
})
export class ProgressComponent {
  @Input() value: number = 0;
  @Input() max: number = 100;
}