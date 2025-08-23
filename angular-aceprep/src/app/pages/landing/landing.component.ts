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
      question: "How does the AI tutoring system work?",
      answer: "Our AI analyzes your responses and learning patterns to provide personalized hints, explanations, and similar problems. It adapts to your learning style and helps you understand concepts step-by-step, just like having a personal tutor available 24/7.",
      isOpen: false
    },
    {
      question: "What subjects and grade levels do you cover?",
      answer: "We specialize in Algebra, Geometry, and SAT Math preparation for grades 9-12. Our content aligns with Common Core standards and covers everything from basic concepts to advanced problem-solving techniques.",
      isOpen: false
    },
    {
      question: "How quickly will I see improvement in my scores?",
      answer: "Most students see noticeable improvement within 2-3 weeks of consistent practice. Our adaptive system ensures you're always working on the right level of difficulty to maximize learning efficiency and score gains.",
      isOpen: false
    },
    {
      question: "Can I use this alongside my regular math classes?",
      answer: "Absolutely! AcePrep is designed to complement your classroom learning. Use it for homework help, test preparation, or to get ahead on upcoming topics. Many teachers recommend our platform to their students.",
      isOpen: false
    },
    {
      question: "What makes AcePrep different from other math platforms?",
      answer: "Our AI provides instant, personalized explanations that adapt to your learning style. Unlike generic platforms, we create custom study plans, offer unlimited practice with detailed analytics, and provide 24/7 support exactly when you need it.",
      isOpen: false
    },
    {
      question: "Is there a basic account option available?",
      answer: "Yes! You can start with our basic account to explore the platform. This includes access to fundamental practice questions and basic progress tracking to help you get familiar with our learning approach.",
      isOpen: false
    },
    {
      question: "How does the progress tracking work?",
      answer: "Our detailed analytics track your accuracy, speed, and learning patterns across all topics. You'll see exactly which areas need improvement, how much time you spend studying, and your progress toward your target scores.",
      isOpen: false
    },
    {
      question: "Do you offer support for parents and teachers?",
      answer: "Yes! Parents can monitor their child's progress through detailed reports, and we offer special teacher accounts for classroom management. Our platform includes features designed specifically for educational professionals.",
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