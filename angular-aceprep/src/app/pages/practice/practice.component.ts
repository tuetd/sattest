import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ButtonComponent } from '@components/ui/button.component';
import { CardComponent, CardContentComponent } from '@components/ui/card.component';

@Component({
  selector: 'app-practice',
  standalone: true,
  imports: [CommonModule, RouterModule, ButtonComponent, CardComponent, CardContentComponent],
  template: `
    <div class="min-h-screen bg-gray-50 p-8">
      <div class="max-w-4xl mx-auto">
        <h1 class="text-3xl font-bold text-gray-900 mb-8">Practice Questions</h1>
        <app-card class="p-8">
          <app-card-content>
            <h2 class="text-xl font-semibold mb-4">Solve: 3x + 7 = 16</h2>
            <div class="space-y-3">
              <button class="w-full text-left p-3 rounded-lg border hover:bg-gray-50">A) x = 3</button>
              <button class="w-full text-left p-3 rounded-lg border hover:bg-gray-50">B) x = 5</button>
              <button class="w-full text-left p-3 rounded-lg border hover:bg-gray-50">C) x = 7</button>
              <button class="w-full text-left p-3 rounded-lg border hover:bg-gray-50">D) x = 9</button>
            </div>
            <div class="mt-6 flex space-x-4">
              <app-button variant="secondary">💡 Ask for Hint</app-button>
              <app-button>Submit Answer</app-button>
            </div>
          </app-card-content>
        </app-card>
      </div>
    </div>
  `
})
export class PracticeComponent {}