import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Observable } from 'rxjs';

import { ButtonComponent } from '@components/ui/button.component';
import { CardComponent, CardContentComponent } from '@components/ui/card.component';
import { BadgeComponent } from '@components/ui/badge.component';
import { AnimatedCounterComponent } from '@components/animated-counter.component';
import { DataService } from '@services/data.service';
import { Testimonial, ParentQuote, Benefit, HowItWorksStep } from '@/app/models';

interface FAQ {
  question: string;
  answer: string;
  isOpen?: boolean;
}

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [
    CommonModule, 
    RouterModule, 
    ButtonComponent, 
    CardComponent, 
    CardContentComponent,
    BadgeComponent,
    AnimatedCounterComponent
  ],
  templateUrl: './landing.component.html',
  styleUrls: ['./landing.component.scss']
})
export class LandingComponent implements OnInit {
  testimonials$: Observable<Testimonial[]>;
  parentQuotes$: Observable<ParentQuote[]>;
  benefits$: Observable<Benefit[]>;
  howItWorks$: Observable<HowItWorksStep[]>;

  faqs: FAQ[] = [
    {
      question: "How does AcePrep's AI tutoring work?",
      answer: "Our AI tutor analyzes your performance patterns and provides personalized hints, explanations, and similar practice problems. It's designed to guide you to the answer without giving it away, helping you truly understand the concepts.",
      isOpen: false
    },
    {
      question: "What subjects does AcePrep cover?",
      answer: "AcePrep specializes in Algebra, Geometry, and comprehensive SAT preparation. Our curriculum covers all essential topics within these subjects with adaptive difficulty levels.",
      isOpen: false
    },
    {
      question: "How much improvement can I expect?",
      answer: "Students typically see significant improvements within 3-4 weeks. Our data shows an average SAT score increase of 320+ points, with 87% of students improving within the first month.",
      isOpen: false
    },
    {
      question: "Is there a free trial available?",
      answer: "Yes! We offer a comprehensive free trial that includes access to practice questions, AI tutoring, and personalized study plans so you can experience the full AcePrep difference.",
      isOpen: false
    },
    {
      question: "How does the personalized study plan work?",
      answer: "Our AI analyzes your performance, identifies knowledge gaps, and creates a customized daily study plan. It adapts in real-time based on your progress and focuses on areas where you need the most improvement.",
      isOpen: false
    }
  ];

  constructor(private dataService: DataService) {
    this.testimonials$ = this.dataService.getTestimonials();
    this.parentQuotes$ = this.dataService.getParentQuotes();
    this.benefits$ = this.dataService.getBenefits();
    this.howItWorks$ = this.dataService.getHowItWorks();
  }

  ngOnInit() {}

  toggleFAQ(index: number) {
    // Close all FAQs first
    this.faqs.forEach((faq, i) => {
      faq.isOpen = i === index ? !faq.isOpen : false;
    });
  }
}