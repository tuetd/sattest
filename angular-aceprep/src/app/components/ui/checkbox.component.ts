import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-checkbox',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="flex items-center space-x-2">
      <input
        type="checkbox"
        [id]="id"
        [checked]="checked"
        [disabled]="disabled"
        (change)="onCheckedChange($event)"
        class="h-4 w-4 rounded border-edu-gray-300 text-edu-blue focus:ring-edu-blue focus:ring-2"
      />
      <label 
        *ngIf="label"
        [for]="id"
        class="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
      >
        {{label}}
      </label>
    </div>
  `
})
export class CheckboxComponent {
  @Input() id: string = '';
  @Input() checked: boolean = false;
  @Input() disabled: boolean = false;
  @Input() label?: string;
  @Output() checkedChange = new EventEmitter<boolean>();

  onCheckedChange(event: Event) {
    const target = event.target as HTMLInputElement;
    this.checkedChange.emit(target.checked);
  }
}