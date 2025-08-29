import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-select',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="relative">
      <select 
        [value]="value"
        (change)="onSelectionChange($event)"
        [disabled]="disabled"
        class="flex h-10 w-full items-center justify-between rounded-md border border-edu-gray-200 bg-white px-3 py-2 text-sm ring-offset-white placeholder:text-edu-gray-500 focus:outline-none focus:ring-2 focus:ring-edu-blue focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <option value="" [selected]="!value">{{placeholder}}</option>
        <option 
          *ngFor="let option of options" 
          [value]="option.value"
          [selected]="option.value === value"
        >
          {{option.label}}
        </option>
      </select>
    </div>
  `
})
export class SelectComponent {
  @Input() value: string = '';
  @Input() placeholder: string = 'Select...';
  @Input() disabled: boolean = false;
  @Input() options: Array<{value: string, label: string}> = [];
  @Output() valueChange = new EventEmitter<string>();

  onSelectionChange(event: Event) {
    const target = event.target as HTMLSelectElement;
    this.valueChange.emit(target.value);
  }
}