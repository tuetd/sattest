import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-separator',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div 
      [class]="orientation === 'horizontal' ? 'h-px w-full bg-edu-gray-200' : 'w-px h-full bg-edu-gray-200'"
    ></div>
  `
})
export class SeparatorComponent {
  @Input() orientation: 'horizontal' | 'vertical' = 'horizontal';
}