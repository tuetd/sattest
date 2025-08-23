import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-animated-counter',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="text-4xl font-bold text-edu-blue mb-2">
      {{ prefix }}{{ currentValue }}{{ suffix }}
    </div>
  `
})
export class AnimatedCounterComponent implements OnInit {
  @Input() end = 0;
  @Input() prefix = '';
  @Input() suffix = '';
  @Input() duration = 1000;

  currentValue = 0;

  ngOnInit() {
    this.animateCounter();
  }

  private animateCounter() {
    const increment = this.end / (this.duration / 16); // 60fps
    const timer = setInterval(() => {
      this.currentValue += increment;
      if (this.currentValue >= this.end) {
        this.currentValue = this.end;
        clearInterval(timer);
      }
    }, 16);
  }
}