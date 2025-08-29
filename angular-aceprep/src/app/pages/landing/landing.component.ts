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
      question: "How is AcePrep different from other test prep programs?",
      answer: "AcePrep combines AI-powered personalization with expert-validated content. Unlike generic test prep, our platform adapts to your specific learning style and pace. You get instant AI tutoring for every question, personalized study plans that evolve with your progress, and practice questions that target your exact weak areas. Most importantly, our content is created and reviewed by former SAT instructors with 10+ years of experience.",
      isOpen: false
    },
    {
      question: "Does AcePrep work on mobile devices?",
      answer: "Yes! AcePrep is fully optimized for mobile, tablet, and desktop. You can study anywhere - on the bus, during lunch break, or at home. The AI chat, practice questions, and progress tracking all work seamlessly across all devices. Your progress syncs automatically, so you can start a practice session on your phone and finish it on your computer. For the best experience with detailed explanations and complex math problems, we recommend using desktop when possible.",
      isOpen: false
    },
    {
      question: "Can I cancel my subscription anytime?",
      answer: "Absolutely. There are no long-term contracts or cancellation fees. You can cancel your premium subscription at any time from your account settings, and you'll continue to have access until the end of your current billing period. Even after canceling, you can still access your basic account with essential features and keep all your progress data.",
      isOpen: false
    },
    {
      question: "How long does it typically take to see score improvements?",
      answer: "Most students see measurable improvements within 2-4 weeks of consistent practice. Our data shows an average improvement of 320+ points in several weeks for students who follow their personalized study plans. However, everyone learns at their own pace - some students see gains in just days, while others take a few months to reach their target scores.",
      isOpen: false
    },
    {
      question: "What subjects and topics does AcePrep cover?",
      answer: "AcePrep specializes in preparation, covering Algebra (linear functions, polynomials, systems of equations), Geometry (triangle theorems, area/perimeter, coordinate geometry), and comprehensive SAT Math prep. We focus deeply on these core areas rather than spreading thin across many subjects, ensuring you get expert-level preparation in the topics that matter most.",
      isOpen: false
    },
    {
      question: "How does the AI tutoring actually work?",
      answer: "Our AI tutor uses advanced language models trained specifically on math education. When you're stuck on a question, you can ask for hints (it won't give away the answer), request step-by-step explanations, or ask to see similar example problems. The AI understands your learning progress and adapts its teaching style to match how you learn best. It's like having a personal tutor available 24/7.",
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