import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import { useState, useEffect, useRef } from "react";
import { 
  GraduationCap, 
  Target, 
  Brain, 
  MessageCircle, 
  FileText, 
  Calendar,
  BookOpen,
  TrendingUp,
  CheckCircle,
  Star,
  Users,
  Award,
  Zap,
  BarChart3,
  Clock,
  Shield,
  ChevronRight,
  ChevronDown,
  Check,
  X,
  Database,
  Search
} from "lucide-react";

// FAQ Item Component
function FAQItem({ question, answer, isOpen, onToggle }: {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="bg-edu-pearl rounded-xl border border-gray-100 overflow-hidden">
      <button
        onClick={onToggle}
        className="w-full px-8 py-6 text-left flex justify-between items-center hover:bg-edu-cream transition-colors"
      >
        <h3 className="text-xl font-bold text-gray-900 pr-4">{question}</h3>
        <ChevronDown
          className={`w-6 h-6 text-gray-500 transition-transform duration-200 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>
      {isOpen && (
        <div className="px-8 pb-6">
          <p className="text-gray-600 leading-relaxed">{answer}</p>
        </div>
      )}
    </div>
  );
}

// Animated Counter Component
function AnimatedCounter({ end, duration = 2000, suffix = "", prefix = "" }: { 
  end: number; 
  duration?: number; 
  suffix?: string; 
  prefix?: string; 
}) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [isVisible]);

  useEffect(() => {
    if (!isVisible) return;

    let startTime: number;
    let animationFrame: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      
      // Easing function for smooth animation
      const easeOutCubic = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(end * easeOutCubic));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [isVisible, end, duration]);

  return (
    <div ref={ref} className="text-6xl font-bold text-white mb-3 flex items-center justify-center min-h-[80px]">
      {prefix}{count.toLocaleString()}{suffix}
    </div>
  );
}

export default function Landing() {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  const faqData = [
    {
      question: "How is AcePrep different from other test prep programs?",
      answer: "AcePrep combines AI-powered personalization with expert-validated content. Unlike generic test prep, our platform adapts to your specific learning style and pace. You get instant AI tutoring for every question, personalized study plans that evolve with your progress, and practice questions that target your exact weak areas. Most importantly, our content is created and reviewed by former SAT instructors with 10+ years of experience."
    },
    {
      question: "Does AcePrep work on mobile devices?",
      answer: "Yes! AcePrep is fully optimized for mobile, tablet, and desktop. You can study anywhere - on the bus, during lunch break, or at home. The AI chat, practice questions, and progress tracking all work seamlessly across all devices. Your progress syncs automatically, so you can start a practice session on your phone and finish it on your computer."
    },
    {
      question: "Can I cancel my subscription anytime?",
      answer: "Absolutely. There are no long-term contracts or cancellation fees. You can cancel your premium subscription at any time from your account settings, and you'll continue to have access until the end of your current billing period. Even after canceling, you can still access your basic account with essential features and keep all your progress data."
    },
    {
      question: "How long does it typically take to see score improvements?",
      answer: "Most students see measurable improvements within 2-4 weeks of consistent practice. Our data shows an average improvement of 150+ points over 8 weeks for students who follow their personalized study plans. However, everyone learns at their own pace - some students see gains in just days, while others take a few months to reach their target scores."
    },
    {
      question: "What subjects and topics does AcePrep cover?",
      answer: "AcePrep specializes in preparation, covering Algebra (linear functions, polynomials, systems of equations), Geometry (triangle theorems, area/perimeter, coordinate geometry), and comprehensive SAT Math prep. We focus deeply on these core areas rather than spreading thin across many subjects, ensuring you get expert-level preparation in the topics that matter most."
    },
    {
      question: "Is there a trial or starter version available?",
      answer: "Yes! You can start with our basic account that includes access to practice questions, essential progress tracking, and limited AI assistance. This lets you experience the platform and see if it's a good fit. When you're ready for unlimited practice, full AI tutoring, and personalized study plans, you can upgrade to premium at any time."
    },
    {
      question: "How does the AI tutoring actually work?",
      answer: "Our AI tutor uses advanced language models trained specifically on math education. When you're stuck on a question, you can ask for hints (it won't give away the answer), request step-by-step explanations, or ask to see similar example problems. The AI understands your learning progress and adapts its teaching style to match how you learn best. It's like having a personal tutor available 24/7."
    },
    {
      question: "What if I'm not satisfied with my progress?",
      answer: "We're confident in our platform, but we understand that every student is different. If you're not seeing the progress you expected after following your study plan consistently for 30 days, reach out to our support team. We'll review your usage patterns, adjust your study plan, and provide additional resources. Your success is our priority, and we'll work with you to achieve your goals."
    }
  ];

  const testimonials = [
    {
      name: "Sarah C.",
      grade: "11th Grade",
      quote: "I went from a 1200 to a 1480 in just 8 weeks. The AI tutor helped me understand exactly where I was making mistakes.",
      rating: 5,
      improvement: "+280 points"
    },
    {
      name: "Marcus J.",
      grade: "12th Grade", 
      quote: "The personalized practice questions were exactly what I needed. No more wasting time on stuff I already knew.",
      rating: 5,
      improvement: "+320 points"
    },
    {
      name: "Emma R.",
      grade: "9th Grade",
      quote: "My parents were amazed at how quickly my math scores improved. The explanations are so clear!",
      rating: 5,
      improvement: "+240 points"
    },
    {
      name: "Alex T.",
      grade: "12th Grade",
      quote: "The questions felt harder than the real SAT, but that's what made me feel ready.",
      rating: 5,
      improvement: "+190 points"
    },
    {
      name: "Jessica P.",
      grade: "10th Grade",
      quote: "Helped me improve in just a few days.",
      rating: 4,
      improvement: "+150 points"
    },
    {
      name: "David K.",
      grade: "12th Grade",
      quote: "It saved me from cramming. I followed the plan and saw my score go up.",
      rating: 5,
      improvement: "+260 points"
    },
    {
      name: "Maya P.",
      grade: "9th Grade",
      quote: "AcePrep helped me figure out exactly what I was doing wrong and I actually started improving fast.",
      rating: 5,
      improvement: "+220 points"
    },
    {
      name: "Ryan M.",
      grade: "10th Grade",
      quote: "Would definitely use again.",
      rating: 4,
      improvement: "+180 points"
    },
    {
      name: "Sophie W.",
      grade: "12th Grade",
      quote: "Best study tool I've used.",
      rating: 5,
      improvement: "+300 points"
    },
    {
      name: "Jordan L.",
      grade: "11th Grade",
      quote: "Making my own practice tests helped me fix the topics I always struggled with.",
      rating: 5,
      improvement: "+210 points"
    },
    {
      name: "Taylor B.",
      grade: "9th Grade",
      quote: "Way better than my old tutor.",
      rating: 5,
      improvement: "+270 points"
    },
    {
      name: "Casey J.",
      grade: "11th Grade",
      quote: "I boosted my score by over 100 points in just a few weeks. Way better than anything else I tried.",
      rating: 5,
      improvement: "+140 points"
    },
    {
      name: "Morgan D.",
      grade: "10th Grade",
      quote: "I love how I can study whenever I want and still get detailed explanations like a real tutor.",
      rating: 5,
      improvement: "+160 points"
    },
    {
      name: "Riley C.",
      grade: "9th Grade",
      quote: "What I like most is I don't have to wait for anyone. I just ask and get help instantly.",
      rating: 5,
      improvement: "+230 points"
    },
    {
      name: "Sam W.",
      grade: "11th Grade",
      quote: "Highly recommended.",
      rating: 5,
      improvement: "+200 points"
    },
    {
      name: "Avery G.",
      grade: "12th Grade",
      quote: "The plans actually make sense. Not just 'do 5 tests' but daily steps that build up.",
      rating: 5,
      improvement: "+250 points"
    },
    {
      name: "Quinn R.",
      grade: "11th Grade",
      quote: "I used to feel stuck after every wrong answer. Now I understand why I got it wrong.",
      rating: 5,
      improvement: "+170 points"
    },
    {
      name: "Blake A.",
      grade: "10th Grade",
      quote: "Real progress in less time.",
      rating: 5,
      improvement: "+190 points"
    },
    {
      name: "Cameron M.",
      grade: "12th Grade",
      quote: "I didn't expect much, but this works way better than YouTube or any app I tried.",
      rating: 5,
      improvement: "+280 points"
    },
    {
      name: "Zoe L.",
      grade: "11th Grade",
      quote: "Finally broke through my 1300 ceiling! The AI explanations are game-changing.",
      rating: 5,
      improvement: "+350 points"
    },
    {
      name: "Dylan R.",
      grade: "10th Grade",
      quote: "My friends couldn't believe I went from failing to acing my math tests.",
      rating: 5,
      improvement: "+400 points"
    },
    {
      name: "Aria K.",
      grade: "12th Grade",
      quote: "Best investment I made for college prep. Worth every penny.",
      rating: 5,
      improvement: "+290 points"
    },
    {
      name: "Parker S.",
      grade: "9th Grade",
      quote: "Love how it doesn't feel like studying. More like solving puzzles!",
      rating: 5,
      improvement: "+180 points"
    },
    {
      name: "Skylar T.",
      grade: "11th Grade",
      quote: "The practice tests are harder than the real SAT, which made me overprepared.",
      rating: 5,
      improvement: "+320 points"
    },
    {
      name: "River P.",
      grade: "12th Grade",
      quote: "Saved me thousands on tutoring and got better results than my friends who had private tutors.",
      rating: 5,
      improvement: "+370 points"
    },
    {
      name: "Sage M.",
      grade: "10th Grade",
      quote: "The AI knows exactly what I need to work on. It's like having a mind reader as a tutor.",
      rating: 5,
      improvement: "+250 points"
    },
    {
      name: "Phoenix W.",
      grade: "11th Grade",
      quote: "Went from dreading math to actually enjoying it. That's a miracle!",
      rating: 5,
      improvement: "+310 points"
    }
  ];

  const parentQuotes = [
    {
      name: "Jennifer W., Parent",
      quote: "Finally, a program that doesn't waste our time. My daughter's confidence in math has completely transformed."
    },
    {
      name: "David M., Math Teacher",
      quote: "I recommend AcePrep to all my students. The diagnostic accuracy is impressive and the results speak for themselves."
    }
  ];

  const benefits = [
    {
      icon: <Target className="w-6 h-6 text-edu-blue" />,
      title: "Unlimited Expert-Verified Questions with Unlimited Smart Generation",
      description: "Comprehensive question bank with AI-powered generation for unlimited practice"
    },
    {
      icon: <Brain className="w-6 h-6 text-edu-green" />,
      title: "Accurately Detect Your Mistakes and Turn Them Into Strengths", 
      description: "Advanced error analysis transforms your weakest areas into your strongest"
    },
    {
      icon: <MessageCircle className="w-6 h-6 text-edu-blue" />,
      title: "24/7 On-Demand Tutor",
      description: "AI tutor available anytime to provide hints, explanations, and personalized guidance"
    },
    {
      icon: <FileText className="w-6 h-6 text-edu-green" />,
      title: "Custom Mock & Practice Test Generator",
      description: "Personalized tests that adapt to your skill level and target areas for improvement"
    },
    {
      icon: <BookOpen className="w-6 h-6 text-edu-blue" />,
      title: "Comprehensive Lecture Notes & Review Materials Included",
      description: "Comprehensive study materials and resources at no additional cost"
    },
    {
      icon: <TrendingUp className="w-6 h-6 text-edu-green" />,
      title: "Personalized Plan Based on Your Goals and Time - Built for Faster Results",
      description: "Custom study plans optimized for your schedule and target score"
    }
  ];

  const howItWorks = [
    {
      step: 1,
      icon: <BarChart3 className="w-8 h-8 text-edu-blue" />,
      title: "1. Take Quick Assessment",
      description: "Complete our 5-minute diagnostic to identify your strengths and areas for improvement"
    },
    {
      step: 2,
      icon: <Brain className="w-8 h-8 text-edu-green" />,
      title: "2. Get Your Custom Plan", 
      description: "Receive a personalized study roadmap tailored to your specific goals and timeline"
    },
    {
      step: 3,
      icon: <Target className="w-8 h-8 text-edu-blue" />,
      title: "3. Practice with AI Support",
      description: "Work through targeted questions with instant feedback and step-by-step explanations"
    },
    {
      step: 4,
      icon: <TrendingUp className="w-8 h-8 text-edu-green" />,
      title: "4. See Results Fast",
      description: "Track your improvement and watch your scores increase week by week"
    }
  ];

  return (
    <div className="min-h-screen bg-edu-cream">
      {/* Header */}
      <div className="bg-edu-off-white border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-2">
              <div className="bg-edu-blue rounded-lg p-2">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-edu-gray-800">AcePrep</span>
            </div>
            
            <div className="flex items-center space-x-4">
              <Link to="/login">
                <Button variant="ghost" className="text-edu-gray-600 hover:text-edu-blue font-medium">
                  Log In
                </Button>
              </Link>
              <Link to="/signup">
                <Button className="bg-edu-blue hover:bg-blue-700 text-white font-medium px-6 py-2">
                  Sign Up
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="pt-14 pb-17 relative overflow-hidden" style={{ backgroundColor: '#b3d9ff' }}>
        {/* Background decoration */}
        <div className="absolute inset-0 bg-grid-white/[0.1] [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))]" />
        <div className="absolute top-10 right-10 w-72 h-72 bg-edu-blue/30 rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-10 w-96 h-96 bg-edu-purple/35 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-edu-primary/25 rounded-full blur-2xl" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <div className="mb-5 leading-tight">
              <div className="text-5xl md:text-6xl font-bold text-edu-gray-800 mb-2">Study Less.</div>
              <div className="text-7xl md:text-8xl font-black" style={{ background: 'linear-gradient(to right, #00CC7A, #0066FF)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                Score More
              </div>
            </div>
            
            <p className="text-xl text-edu-gray-600 mb-6 leading-relaxed max-w-3xl mx-auto">
              No random drills. No generic reviews. Every session is designed to improve your score. 
              Our system learns what you need and gives you only the most effective questions and lessons.
            </p>
            
            <div className="grid md:grid-cols-3 gap-6 mt-6">
              <div className="text-center p-8">
                <div className="text-edu-gray-800 font-bold text-lg leading-tight">Unlimited Practice Questions</div>
              </div>
              <div className="text-center p-8">
                <div className="text-edu-gray-800 font-bold text-lg leading-tight">Significant Score Boost in Under 3 Weeks</div>
              </div>
              <div className="text-center p-8">
                <div className="text-edu-gray-800 font-bold text-lg leading-tight">On-Demand Tutor Support</div>
              </div>
            </div>

            <div className="flex justify-center mb-10">
              <Link to="/dashboard">
                <Button size="lg" className="bg-edu-blue text-white hover:bg-blue-700 px-24 py-12 text-3xl font-bold transform hover:scale-105 transition-all duration-300">
                  Increase Your Score Now <ChevronRight className="w-8 h-8 ml-4" />
                </Button>
              </Link>
            </div>

            {/* Statistics */}
            <div className="grid md:grid-cols-3 gap-8 mt-6">
              <div className="text-center p-8 bg-edu-green rounded-xl hover:transition-all duration-300 border-0 hover:scale-105 hover:-translate-y-1 flex flex-col justify-center min-h-[160px]">
                <AnimatedCounter end={87} suffix="%" duration={1200} />
                <div className="text-sm font-medium text-white opacity-80 mt-2">Students improved within 4 weeks</div>
              </div>
              <div className="text-center p-8 bg-edu-green rounded-xl hover:transition-all duration-300 border-0 hover:scale-105 hover:-translate-y-1 flex flex-col justify-center min-h-[160px]">
                <AnimatedCounter end={320} prefix="+" duration={1000} />
                <div className="text-sm font-medium text-white opacity-80 mt-2">Average point increase</div>
              </div>
              <div className="text-center p-8 bg-edu-green rounded-xl hover:transition-all duration-300 border-0 hover:scale-105 hover:-translate-y-1 flex flex-col justify-center min-h-[160px]">
                <AnimatedCounter end={15000} suffix="+" duration={1500} />
                <div className="text-sm font-medium text-white opacity-80 mt-2">Students helped</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Benefits */}
      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-edu-gray-800 mb-6">
              Everything You Need to <span className="text-edu-blue">Excel</span>
            </h2>
            <p className="text-xl text-edu-gray-600 max-w-2xl mx-auto">
              Comprehensive tools and features designed to maximize your learning efficiency and test performance
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <Card key={index} className="p-8 border-0 hover:transition-all duration-300 hover:-translate-y-2 bg-edu-pearl rounded-xl shadow-none">
                <CardContent className="p-0">
                  <div className="text-center flex items-center justify-center min-h-[120px]">
                    <h3 className="font-bold text-edu-gray-800 text-xl leading-tight">
                      {benefit.title}
                    </h3>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof & Reviews */}
      <section className="py-16 bg-edu-pearl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-edu-gray-800 mb-6">
              Proven Results from <span className="text-edu-green">Real Students</span>
            </h2>
          </div>

          {/* Student Testimonials */}
          <div className="text-center mb-8">
            <Badge variant="secondary" className="px-6 py-3 text-base font-medium">
              Used by students across top-performing districts and competitive schools
            </Badge>
          </div>
        </div>

        {/* Full Width Scrolling Testimonials */}
        <div className="testimonials-container mb-16">
          <div className="flex animate-scroll gap-6" style={{
            width: `${testimonials.length * 3 * 300}px`,
            animationDuration: `${Math.max(120, testimonials.length * 4)}s`
          }}>
            {testimonials.concat(testimonials).concat(testimonials).map((testimonial, index) => (
              <Card key={index} className="bg-white hover:transition-shadow duration-300 flex-shrink-0 w-72 border-0 shadow-none">
                <CardContent className="p-5">
                  <div className="flex items-center mb-3">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        className={`w-4 h-4 ${
                          i < testimonial.rating 
                            ? 'text-yellow-400 fill-current' 
                            : 'text-gray-300'
                        }`} 
                      />
                    ))}
                  </div>
                  <blockquote className="text-edu-gray-700 mb-3 italic text-sm leading-relaxed">
                    "{testimonial.quote}"
                  </blockquote>
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-semibold text-edu-gray-800 text-sm">{testimonial.name}</div>
                      <div className="text-xs text-edu-gray-600">{testimonial.grade}</div>
                    </div>
                    <Badge variant="secondary" className="bg-edu-green/10 text-edu-green border-edu-green/20 text-xs">
                      {testimonial.improvement}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Parent & Teacher Quotes */}
          <div className="grid md:grid-cols-2 gap-8">
            {parentQuotes.map((quote, index) => (
              <Card key={index} className="bg-white backdrop-blur-sm border-0 shadow-none">
                <CardContent className="p-6">
                  <blockquote className="text-lg text-edu-gray-700 mb-4 italic">
                    "{quote.quote}"
                  </blockquote>
                  <div className="font-semibold text-edu-gray-800">{quote.name}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-edu-gray-800 mb-6">
              Why <span className="text-edu-blue">AcePrep</span> vs Other Services?
            </h2>
            <p className="text-xl text-edu-gray-600 max-w-3xl mx-auto">
              See how AcePrep's advanced approach delivers faster results than traditional test prep platforms
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 mb-16">
            {/* AcePrep Column */}
            <div className="bg-edu-blue-ultralight p-8 rounded-xl border-0">
              <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-edu-blue rounded-full mb-4">
                  <Zap className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-edu-gray-800 mb-2">AcePrep</h3>
                <p className="text-edu-gray-600">Next-Generation Test Prep</p>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-edu-green mt-1 flex-shrink-0" />
                  <div>
                    <div className="font-semibold text-edu-gray-800">Studies Past Exam Patterns</div>
                    <div className="text-sm text-edu-gray-600">Analyzes real SAT structures to create authentic questions</div>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-edu-green mt-1 flex-shrink-0" />
                  <div>
                    <div className="font-semibold text-edu-gray-800">Unlimited Fresh Questions</div>
                    <div className="text-sm text-edu-gray-600">Generates new questions on-demand, never repeats content</div>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-edu-green mt-1 flex-shrink-0" />
                  <div>
                    <div className="font-semibold text-edu-gray-800">Pinpoint Weakness Detection</div>
                    <div className="text-sm text-edu-gray-600">Identifies exact problem areas with surgical precision</div>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-edu-green mt-1 flex-shrink-0" />
                  <div>
                    <div className="font-semibold text-edu-gray-800">Accelerated Score Growth</div>
                    <div className="text-sm text-edu-gray-600">Fastest path to higher scores through targeted practice</div>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-edu-green mt-1 flex-shrink-0" />
                  <div>
                    <div className="font-semibold text-edu-gray-800">24/7 AI Tutor Support</div>
                    <div className="text-sm text-edu-gray-600">Instant explanations and personalized guidance</div>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-edu-green mt-1 flex-shrink-0" />
                  <div>
                    <div className="font-semibold text-edu-gray-800">Adaptive Learning System</div>
                    <div className="text-sm text-edu-gray-600">Adjusts difficulty based on your progress in real-time</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Other Services Column */}
            <div className="bg-gray-50 p-8 rounded-xl border-0">
              <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-400 rounded-full mb-4">
                  <Database className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-600 mb-2">Other Services</h3>
                <p className="text-gray-500">Traditional Question Banks</p>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <X className="w-5 h-5 text-red-500 mt-1 flex-shrink-0" />
                  <div>
                    <div className="font-semibold text-gray-600">Recycle Old Questions</div>
                    <div className="text-sm text-gray-500">Limited question pools that students memorize</div>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <X className="w-5 h-5 text-red-500 mt-1 flex-shrink-0" />
                  <div>
                    <div className="font-semibold text-gray-600">Fixed Question Banks</div>
                    <div className="text-sm text-gray-500">Same questions for everyone, regardless of skill level</div>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <X className="w-5 h-5 text-red-500 mt-1 flex-shrink-0" />
                  <div>
                    <div className="font-semibold text-gray-600">Generic Feedback</div>
                    <div className="text-sm text-gray-500">Basic explanations without personalized insights</div>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <X className="w-5 h-5 text-red-500 mt-1 flex-shrink-0" />
                  <div>
                    <div className="font-semibold text-gray-600">Slower Progress</div>
                    <div className="text-sm text-gray-500">One-size-fits-all approach takes longer</div>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <X className="w-5 h-5 text-red-500 mt-1 flex-shrink-0" />
                  <div>
                    <div className="font-semibold text-gray-600">Limited Support</div>
                    <div className="text-sm text-gray-500">Pre-written explanations, no interactive help</div>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <X className="w-5 h-5 text-red-500 mt-1 flex-shrink-0" />
                  <div>
                    <div className="font-semibold text-gray-600">Static Learning Path</div>
                    <div className="text-sm text-gray-500">Fixed curriculum that doesn't adapt to you</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center">
            <Link to="/dashboard">
              <Button size="lg" className="bg-edu-blue text-white hover:bg-blue-700 px-16 py-6 text-xl font-bold transform hover:scale-105 transition-all duration-300">
                Experience the AcePrep Difference <ChevronRight className="w-6 h-6 ml-3" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-edu-pearl relative overflow-hidden">
        {/* Background decorations */}
        <div className="absolute top-20 left-10 w-32 h-32 bg-edu-blue/20 rounded-full blur-2xl"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-edu-purple/20 rounded-full blur-2xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-edu-primary/20 rounded-full blur-xl"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-edu-gray-800 mb-6">
              How It <span className="text-edu-blue">Works</span>
            </h2>
            <p className="text-xl text-edu-gray-600 max-w-2xl mx-auto">
              Get started in minutes with our proven 4-step process
            </p>
          </div>

          <div className="space-y-16">
            {howItWorks.map((step, index) => (
              <div key={index} className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
                {/* Content Side */}
                <div className={`lg:w-1/3 text-center lg:text-left ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <div className="bg-white p-8 rounded-xl border-0 shadow-none">
                    <h3 className="text-2xl font-bold text-edu-gray-800 mb-4">
                      {step.title.replace(/^\d+\.\s*/, '')}
                    </h3>
                    <p className="text-lg text-edu-gray-600 leading-relaxed mb-6">
                      {step.description}
                    </p>
                    {index < howItWorks.length - 1 && (
                      <div className="flex justify-center lg:justify-start">
                        <div className="w-12 h-1 bg-edu-primary rounded-full"></div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Screenshot Side */}
                <div className={`lg:w-2/3 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <div className="w-full max-w-4xl mx-auto h-96 rounded-2xl overflow-hidden hover:transition-all duration-500 hover:scale-105">
                    {index === 0 && (
                      <svg className="w-full h-full block" viewBox="0 0 600 480" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
                        <defs>
                          <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#e0f2fe"/>
                            <stop offset="100%" stopColor="#f0f9ff"/>
                          </linearGradient>
                        </defs>
                        <rect width="600" height="480" fill="url(#bgGrad)" rx="16"/>
                        
                        {/* Header */}
                        <rect x="0" y="0" width="600" height="80" fill="#3b82f6"/>
                        <circle cx="50" cy="40" r="15" fill="white" opacity="0.2"/>
                        <circle cx="550" cy="40" r="12" fill="white" opacity="0.3"/>
                        <rect x="20" y="30" width="60" height="20" rx="10" fill="white" opacity="0.1"/>
                        
                        {/* Progress Circle */}
                        <circle cx="180" cy="220" r="85" fill="#ffffff" stroke="#e2e8f0" strokeWidth="10"/>
                        <circle cx="180" cy="220" r="65" fill="none" stroke="#f1f5f9" strokeWidth="18"/>
                        <circle cx="180" cy="220" r="65" fill="none" stroke="#10b981" strokeWidth="18" 
                                strokeDasharray="360" strokeDashoffset="47" transform="rotate(-90 180 220)"/>
                        <circle cx="180" cy="220" r="45" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="2"/>
                        <text x="180" y="235" textAnchor="middle" className="text-4xl font-bold" fill="#10b981" fontFamily="Arial">80%</text>
                        
                        {/* Stats Blocks with Icons */}
                        <rect x="350" y="160" width="220" height="60" rx="15" fill="#3b82f6" stroke="#2563eb" strokeWidth="1"/>
                        <circle cx="375" cy="190" r="12" fill="white"/>
                        <rect x="371" y="186" width="8" height="8" fill="#3b82f6"/>
                        <rect x="400" y="175" width="150" height="8" rx="4" fill="white" opacity="0.3"/>
                        <rect x="400" y="195" width="120" height="6" rx="3" fill="white" opacity="0.5"/>
                        
                        <rect x="350" y="240" width="220" height="60" rx="15" fill="#f59e0b" stroke="#d97706" strokeWidth="1"/>
                        <circle cx="375" cy="270" r="12" fill="white"/>
                        <path d="M370 270 L375 275 L383 265" stroke="#f59e0b" strokeWidth="3" fill="none"/>
                        <rect x="400" y="255" width="130" height="8" rx="4" fill="white" opacity="0.3"/>
                        <rect x="400" y="275" width="100" height="6" rx="3" fill="white" opacity="0.5"/>
                        
                        <rect x="350" y="320" width="220" height="60" rx="15" fill="#10b981" stroke="#059669" strokeWidth="1"/>
                        <circle cx="375" cy="350" r="12" fill="white"/>
                        <rect x="371" y="346" width="8" height="8" rx="2" fill="#10b981"/>
                        <rect x="400" y="335" width="140" height="8" rx="4" fill="white" opacity="0.3"/>
                        <rect x="400" y="355" width="110" height="6" rx="3" fill="white" opacity="0.5"/>
                        
                        {/* CTA Button */}
                        <rect x="100" y="400" width="400" height="70" rx="25" fill="#3b82f6" stroke="#2563eb" strokeWidth="2"/>
                        <rect x="120" y="420" width="360" height="30" rx="15" fill="white" opacity="0.1"/>
                        <text x="300" y="445" textAnchor="middle" className="text-2xl font-bold" fill="white" fontFamily="Arial">START</text>
                        <circle cx="450" cy="435" r="8" fill="white" opacity="0.3"/>
                        <path d="M445 435 L450 440 L455 430" stroke="white" strokeWidth="2" fill="none"/>
                      </svg>
                    )}
                    {index === 1 && (
                      <svg className="w-full h-full block" viewBox="0 0 600 480" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
                        <defs>
                          <linearGradient id="bgGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#f0fdf4"/>
                            <stop offset="100%" stopColor="#ecfdf5"/>
                          </linearGradient>
                        </defs>
                        <rect width="600" height="480" fill="url(#bgGrad2)" rx="16"/>
                        
                        {/* Header */}
                        <rect x="0" y="0" width="600" height="70" fill="#10b981"/>
                        <rect x="20" y="15" width="80" height="15" rx="7" fill="white" opacity="0.2"/>
                        <circle cx="550" cy="35" r="10" fill="white" opacity="0.3"/>
                        <rect x="450" y="25" width="60" height="8" rx="4" fill="white" opacity="0.4"/>
                        
                        {/* Timeline */}
                        <line x1="90" y1="110" x2="90" y2="370" stroke="#d1d5db" strokeWidth="8"/>
                        <circle cx="90" cy="110" r="6" fill="#10b981"/>
                        <circle cx="90" cy="370" r="6" fill="#10b981"/>
                        
                        {/* Step 1 - Enhanced Color Block */}
                        <circle cx="90" cy="140" r="22" fill="#10b981" stroke="#059669" strokeWidth="3"/>
                        <text x="90" y="148" textAnchor="middle" className="text-lg font-bold" fill="white" fontFamily="Arial">1</text>
                        <rect x="130" y="115" width="450" height="50" rx="18" fill="#10b981" stroke="#059669" strokeWidth="2"/>
                        <rect x="150" y="130" width="200" height="20" rx="10" fill="white" opacity="0.2"/>
                        <rect x="370" y="125" width="80" height="12" rx="6" fill="white" opacity="0.3"/>
                        <rect x="370" y="145" width="120" height="8" rx="4" fill="white" opacity="0.4"/>
                        <circle cx="550" cy="140" r="8" fill="white" opacity="0.5"/>
                        
                        {/* Step 2 - Enhanced Color Block */}
                        <circle cx="90" cy="210" r="22" fill="#3b82f6" stroke="#2563eb" strokeWidth="3"/>
                        <text x="90" y="218" textAnchor="middle" className="text-lg font-bold" fill="white" fontFamily="Arial">2</text>
                        <rect x="130" y="185" width="450" height="50" rx="18" fill="#3b82f6" stroke="#2563eb" strokeWidth="2"/>
                        <rect x="150" y="200" width="180" height="20" rx="10" fill="white" opacity="0.2"/>
                        <rect x="350" y="195" width="100" height="12" rx="6" fill="white" opacity="0.3"/>
                        <rect x="350" y="215" width="140" height="8" rx="4" fill="white" opacity="0.4"/>
                        <circle cx="550" cy="210" r="8" fill="white" opacity="0.5"/>
                        
                        {/* Step 3 - Enhanced Color Block */}
                        <circle cx="90" cy="280" r="22" fill="#f59e0b" stroke="#d97706" strokeWidth="3"/>
                        <text x="90" y="288" textAnchor="middle" className="text-lg font-bold" fill="white" fontFamily="Arial">3</text>
                        <rect x="130" y="255" width="450" height="50" rx="18" fill="#f59e0b" stroke="#d97706" strokeWidth="2"/>
                        <rect x="150" y="270" width="220" height="20" rx="10" fill="white" opacity="0.2"/>
                        <rect x="390" y="265" width="90" height="12" rx="6" fill="white" opacity="0.3"/>
                        <rect x="390" y="285" width="130" height="8" rx="4" fill="white" opacity="0.4"/>
                        <circle cx="550" cy="280" r="8" fill="white" opacity="0.5"/>
                        
                        {/* Enhanced Progress Bar */}
                        <rect x="50" y="340" width="500" height="35" rx="17" fill="#e2e8f0" stroke="#cbd5e1" strokeWidth="2"/>
                        <rect x="50" y="340" width="300" height="35" rx="17" fill="#10b981" stroke="#059669" strokeWidth="2"/>
                        <circle cx="350" cy="357" r="12" fill="#059669"/>
                        <circle cx="350" cy="357" r="8" fill="white"/>
                        <text x="200" y="363" textAnchor="middle" className="text-lg font-bold" fill="white" fontFamily="Arial">60%</text>
                        <rect x="70" y="350" width="260" height="15" rx="7" fill="white" opacity="0.2"/>
                      </svg>
                    )}
                    {index === 2 && (
                      <svg className="w-full h-full block" viewBox="0 0 600 480" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
                        <defs>
                          <linearGradient id="bgGrad3" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#fdf4ff"/>
                            <stop offset="100%" stopColor="#faf5ff"/>
                          </linearGradient>
                        </defs>
                        <rect width="600" height="480" fill="url(#bgGrad3)" rx="16"/>
                        
                        {/* Question Panel */}
                        <rect x="0" y="0" width="600" height="100" fill="#8b5cf6"/>
                        <rect x="20" y="20" width="560" height="60" rx="15" fill="white" opacity="0.1"/>
                        <circle cx="50" cy="25" r="8" fill="white" opacity="0.3"/>
                        <circle cx="70" cy="25" r="8" fill="white" opacity="0.2"/>
                        <circle cx="90" cy="25" r="8" fill="white" opacity="0.1"/>
                        <text x="300" y="60" textAnchor="middle" className="text-3xl font-bold" fill="white" fontFamily="Arial">2x + 5 = 13</text>
                        <rect x="450" y="70" width="120" height="15" rx="7" fill="white" opacity="0.2"/>
                        
                        {/* AI Assistant Panel */}
                        <rect x="75" y="155" width="180" height="200" rx="15" fill="#8b5cf6" stroke="#7c3aed" strokeWidth="2"/>
                        <rect x="83" y="163" width="164" height="184" rx="10" fill="white" opacity="0.1"/>
                        <circle cx="165" cy="195" r="20" fill="white" stroke="#e2e8f0" strokeWidth="2"/>
                        <circle cx="165" cy="195" r="14" fill="#8b5cf6"/>
                        <text x="165" y="201" textAnchor="middle" className="text-base font-bold" fill="white" fontFamily="Arial">AI</text>
                        <circle cx="157" cy="188" r="2" fill="white" opacity="0.8"/>
                        <circle cx="173" cy="188" r="2" fill="white" opacity="0.8"/>
                        
                        {/* AI Features */}
                        <rect x="90" y="225" width="130" height="25" rx="12" fill="#3b82f6" stroke="#2563eb" strokeWidth="1"/>
                        <circle cx="100" cy="237" r="4" fill="white" opacity="0.4"/>
                        <rect x="110" y="234" width="80" height="4" rx="2" fill="white" opacity="0.3"/>
                        <rect x="110" y="241" width="60" height="3" rx="1" fill="white" opacity="0.4"/>
                        
                        <rect x="90" y="260" width="130" height="25" rx="12" fill="#10b981" stroke="#059669" strokeWidth="1"/>
                        <circle cx="100" cy="272" r="4" fill="white" opacity="0.4"/>
                        <rect x="110" y="269" width="70" height="4" rx="2" fill="white" opacity="0.3"/>
                        <rect x="110" y="276" width="85" height="3" rx="1" fill="white" opacity="0.4"/>
                        
                        <rect x="90" y="295" width="130" height="25" rx="12" fill="#f59e0b" stroke="#d97706" strokeWidth="1"/>
                        <circle cx="100" cy="307" r="4" fill="white" opacity="0.4"/>
                        <rect x="110" y="304" width="75" height="4" rx="2" fill="white" opacity="0.3"/>
                        <rect x="110" y="311" width="65" height="3" rx="1" fill="white" opacity="0.4"/>
                        
                        {/* Answer Options */}
                        <rect x="325" y="155" width="200" height="200" rx="15" fill="#ffffff" stroke="#e2e8f0" strokeWidth="2"/>
                        <rect x="333" y="163" width="184" height="184" rx="10" fill="#f8fafc"/>
                        
                        <rect x="345" y="185" width="160" height="30" rx="10" fill="#f3f4f6" stroke="#d1d5db" strokeWidth="1"/>
                        <circle cx="357" cy="200" r="4" fill="#6b7280"/>
                        <text x="369" y="203" className="text-sm" fill="#374151" fontFamily="Arial">A) x = 3</text>
                        <rect x="465" y="195" width="30" height="4" rx="2" fill="#e2e8f0"/>
                        
                        <rect x="345" y="225" width="160" height="30" rx="10" fill="#10b981" stroke="#059669" strokeWidth="2"/>
                        <circle cx="357" cy="240" r="4" fill="white"/>
                        <text x="369" y="243" className="text-sm" fill="white" fontFamily="Arial">B) x = 4</text>
                        <circle cx="485" cy="240" r="8" fill="white"/>
                        <path d="M481 240 L484 243 L490 237" stroke="#10b981" strokeWidth="2" fill="none"/>
                        <rect x="465" y="236" width="18" height="4" rx="2" fill="white" opacity="0.4"/>
                        
                        <rect x="345" y="265" width="160" height="30" rx="10" fill="#f3f4f6" stroke="#d1d5db" strokeWidth="1"/>
                        <circle cx="357" cy="280" r="4" fill="#6b7280"/>
                        <text x="369" y="283" className="text-sm" fill="#374151" fontFamily="Arial">C) x = 5</text>
                        <rect x="465" y="276" width="25" height="4" rx="2" fill="#e2e8f0"/>
                      </svg>
                    )}
                    {index === 3 && (
                      <svg className="w-full h-full block" viewBox="0 0 600 480" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
                        <defs>
                          <linearGradient id="bgGrad4" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#f0fdfa"/>
                            <stop offset="100%" stopColor="#f0fdf4"/>
                          </linearGradient>
                        </defs>
                        <rect width="600" height="480" fill="url(#bgGrad4)" rx="16"/>
                        
                        {/* Header Stats */}
                        <rect x="115" y="110" width="110" height="55" rx="12" fill="#10b981" stroke="#059669" strokeWidth="2"/>
                        <rect x="121" y="116" width="98" height="43" rx="8" fill="white" opacity="0.15"/>
                        <circle cx="130" cy="125" r="4" fill="white" opacity="0.5"/>
                        <rect x="140" y="122" width="50" height="4" rx="2" fill="white" opacity="0.4"/>
                        <text x="170" y="145" textAnchor="middle" className="text-lg font-bold" fill="white" fontFamily="Arial">1450</text>
                        <rect x="130" y="152" width="65" height="3" rx="1" fill="white" opacity="0.3"/>
                        
                        <rect x="245" y="110" width="110" height="55" rx="12" fill="#3b82f6" stroke="#2563eb" strokeWidth="2"/>
                        <rect x="251" y="116" width="98" height="43" rx="8" fill="white" opacity="0.15"/>
                        <circle cx="260" cy="125" r="4" fill="white" opacity="0.5"/>
                        <path d="M257 125 L260 128 L265 122" stroke="white" strokeWidth="2" fill="none" opacity="0.7"/>
                        <text x="300" y="145" textAnchor="middle" className="text-lg font-bold" fill="white" fontFamily="Arial">+320</text>
                        <rect x="260" y="152" width="65" height="3" rx="1" fill="white" opacity="0.3"/>
                        
                        <rect x="375" y="110" width="110" height="55" rx="12" fill="#f59e0b" stroke="#d97706" strokeWidth="2"/>
                        <rect x="381" y="116" width="98" height="43" rx="8" fill="white" opacity="0.15"/>
                        <circle cx="390" cy="125" r="4" fill="white" opacity="0.5"/>
                        <rect x="400" y="122" width="55" height="4" rx="2" fill="white" opacity="0.4"/>
                        <text x="430" y="145" textAnchor="middle" className="text-lg font-bold" fill="white" fontFamily="Arial">1600</text>
                        <rect x="390" y="152" width="65" height="3" rx="1" fill="white" opacity="0.3"/>
                        
                        {/* Progress Chart */}
                        <rect x="115" y="190" width="370" height="120" rx="12" fill="#ffffff" stroke="#e2e8f0" strokeWidth="2"/>
                        <rect x="123" y="198" width="354" height="104" rx="8" fill="#f8fafc"/>
                        
                        {/* Chart Grid */}
                        <line x1="135" y1="210" x2="465" y2="210" stroke="#f1f5f9" strokeWidth="1"/>
                        <line x1="135" y1="230" x2="465" y2="230" stroke="#f1f5f9" strokeWidth="1"/>
                        <line x1="135" y1="250" x2="465" y2="250" stroke="#f1f5f9" strokeWidth="1"/>
                        <line x1="135" y1="270" x2="465" y2="270" stroke="#f1f5f9" strokeWidth="1"/>
                        <line x1="135" y1="290" x2="465" y2="290" stroke="#f1f5f9" strokeWidth="1"/>
                        
                        {/* Progress Line */}
                        <path d="M155 280 L185 265 L215 250 L245 235 L275 225 L305 220 L335 218 L385 215" stroke="#10b981" strokeWidth="4" fill="none"/>
                        <path d="M155 280 L185 265 L215 250 L245 235 L275 225 L305 220 L335 218 L385 215" stroke="white" strokeWidth="2" fill="none" opacity="0.4"/>
                        
                        {/* Data Points */}
                        <circle cx="155" cy="280" r="6" fill="#10b981" stroke="white" strokeWidth="2"/>
                        <circle cx="185" cy="265" r="6" fill="#10b981" stroke="white" strokeWidth="2"/>
                        <circle cx="215" cy="250" r="6" fill="#10b981" stroke="white" strokeWidth="2"/>
                        <circle cx="245" cy="235" r="6" fill="#10b981" stroke="white" strokeWidth="2"/>
                        <circle cx="275" cy="225" r="6" fill="#10b981" stroke="white" strokeWidth="2"/>
                        <circle cx="305" cy="220" r="6" fill="#10b981" stroke="white" strokeWidth="2"/>
                        <circle cx="335" cy="218" r="6" fill="#10b981" stroke="white" strokeWidth="2"/>
                        <circle cx="385" cy="215" r="6" fill="#f59e0b" stroke="white" strokeWidth="2"/>
                        
                        {/* Week Labels */}
                        <text x="155" y="298" textAnchor="middle" className="text-xs" fill="#64748b" fontFamily="Arial">W1</text>
                        <text x="215" y="298" textAnchor="middle" className="text-xs" fill="#64748b" fontFamily="Arial">W3</text>
                        <text x="275" y="298" textAnchor="middle" className="text-xs" fill="#64748b" fontFamily="Arial">W5</text>
                        <text x="335" y="298" textAnchor="middle" className="text-xs" fill="#64748b" fontFamily="Arial">W7</text>
                        
                        {/* Achievement Badge */}
                        <rect x="115" y="330" width="370" height="30" rx="10" fill="#10b981" stroke="#059669" strokeWidth="2"/>
                        <rect x="123" y="338" width="354" height="14" rx="6" fill="white" opacity="0.15"/>
                        <circle cx="140" cy="345" r="8" fill="white" stroke="#10b981" strokeWidth="1"/>
                        <circle cx="140" cy="345" r="5" fill="#10b981"/>
                        <text x="140" y="348" textAnchor="middle" className="text-xs font-bold" fill="white" fontFamily="Arial">✓</text>
                        <rect x="155" y="341" width="120" height="6" rx="3" fill="white" opacity="0.25"/>
                        <rect x="290" y="342" width="90" height="4" rx="2" fill="white" opacity="0.35"/>
                        <circle cx="415" cy="345" r="4" fill="white" opacity="0.45"/>
                      </svg>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="flex justify-center mt-16">
            <Link to="/signup">
              <Button size="lg" className="bg-edu-blue text-white hover:bg-blue-700 px-24 py-12 text-3xl font-bold hover:transform hover:scale-105 transition-all duration-300">
                Start Now <ChevronRight className="w-8 h-8 ml-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Validation & Trust Markers */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-edu-gray-800 mb-6">
              Trusted by <span className="text-edu-blue">Education Professionals</span>
            </h2>
            <p className="text-xl text-edu-gray-600 max-w-3xl mx-auto">
              Our platform is designed and validated by experienced educators who understand what students need to succeed
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            <div className="text-center p-8 bg-edu-card-white rounded-xl backdrop-blur-sm hover:transition-all duration-300 border-0 shadow-none hover:scale-105">
              <div className="w-16 h-16 bg-edu-blue rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-edu-gray-800 mb-4">
                Expert-Validated Content
              </h3>
              <p className="text-edu-gray-600 leading-relaxed">
                All practice questions and study materials reviewed by former SAT instructors with 10+ years of experience
              </p>
            </div>

            <div className="text-center p-8 bg-edu-card-white rounded-xl backdrop-blur-sm hover:transition-all duration-300 border-0 shadow-none hover:scale-105">
              <div className="w-16 h-16 bg-edu-green rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C20.832 18.477 19.246 18 17.5 18c-1.746 0-3.332.477-4.5 1.253"/>
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-edu-gray-800 mb-4">
                Curriculum-Aligned Learning
              </h3>
              <p className="text-edu-gray-600 leading-relaxed">
                Built by certified math educators following Common Core and state standards for maximum effectiveness
              </p>
            </div>

            <div className="text-center p-8 bg-edu-card-white rounded-xl backdrop-blur-sm hover:transition-all duration-300 border-0 shadow-none hover:scale-105">
              <div className="w-16 h-16 bg-edu-purple rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 515.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/>
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-edu-gray-800 mb-4">
                Teacher-Recommended Platform
              </h3>
              <p className="text-edu-gray-600 leading-relaxed">
                Trusted by top math teachers and academic coaches nationwide for student preparation and progress tracking
              </p>
            </div>

            <div className="text-center p-8 bg-edu-card-white rounded-xl backdrop-blur-sm hover:transition-all duration-300 border-0 shadow-none hover:scale-105">
              <div className="w-16 h-16 bg-edu-orange rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/>
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-edu-gray-800 mb-4">
                Proven Results & Analytics
              </h3>
              <p className="text-edu-gray-600 leading-relaxed">
                Research-backed methodologies with detailed analytics trusted by education professionals for measurable outcomes
              </p>
            </div>

            <div className="text-center p-8 bg-edu-card-white rounded-xl backdrop-blur-sm hover:transition-all duration-300 border-0 shadow-none hover:scale-105">
              <div className="w-16 h-16 bg-edu-cyan rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4"/>
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-edu-gray-800 mb-4">
                Adaptive Learning Technology
              </h3>
              <p className="text-edu-gray-600 leading-relaxed">
                AI-powered personalization developed with input from cognitive scientists and educational technology experts
              </p>
            </div>

            <div className="text-center p-8 bg-edu-card-white rounded-xl backdrop-blur-sm hover:transition-all duration-300 border-0 shadow-none hover:scale-105">
              <div className="w-16 h-16 bg-edu-primary rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-edu-gray-800 mb-4">
                Student-Centered Design
              </h3>
              <p className="text-edu-gray-600 leading-relaxed">
                Every feature designed with student wellness and engagement in mind, guided by experienced counselors and educators
              </p>
            </div>
          </div>


        </div>
      </section>

      {/* Platform Preview/Demo Section */}
      <section className="py-20 bg-gradient-to-b from-edu-cream to-edu-pearl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-edu-gray-800 mb-6">
              See Inside <span className="text-edu-blue">AcePrep</span>
            </h2>
            <p className="text-xl text-edu-gray-600 max-w-3xl mx-auto">
              Take a look at the actual platform your student will be using. No surprises, just powerful learning tools.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            {/* Dashboard Preview */}
            <div className="order-2 lg:order-1">
              <div className="bg-white rounded-2xl overflow-hidden border-0 shadow-none">
                <div className="bg-edu-blue px-6 py-4">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-white/30 rounded-full"></div>
                    <div className="w-3 h-3 bg-white/30 rounded-full"></div>
                    <div className="w-3 h-3 bg-white/30 rounded-full"></div>
                    <div className="text-white text-sm ml-4">Dashboard</div>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-2xl font-bold text-gray-900">Welcome back, Sarah!</h3>
                    <div className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold">
                      7-day streak 🔥
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-3 gap-4 mb-6">
                    <div className="bg-blue-50 p-4 rounded-lg text-center">
                      <div className="text-2xl font-bold text-edu-blue">1420</div>
                      <div className="text-sm text-gray-600">Current Score</div>
                    </div>
                    <div className="bg-green-50 p-4 rounded-lg text-center">
                      <div className="text-2xl font-bold text-green-600">+180</div>
                      <div className="text-sm text-gray-600">Improvement</div>
                    </div>
                    <div className="bg-purple-50 p-4 rounded-lg text-center">
                      <div className="text-2xl font-bold text-purple-600">89%</div>
                      <div className="text-sm text-gray-600">Accuracy</div>
                    </div>
                  </div>

                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-semibold mb-2">Today's Study Plan</h4>
                    <div className="space-y-2">
                      <div className="flex items-center">
                        <div className="w-4 h-4 bg-green-500 rounded-full mr-3"></div>
                        <span className="text-sm">Linear equations practice (15 min)</span>
                      </div>
                      <div className="flex items-center">
                        <div className="w-4 h-4 bg-edu-blue rounded-full mr-3"></div>
                        <span className="text-sm">Geometry review (20 min)</span>
                      </div>
                      <div className="flex items-center">
                        <div className="w-4 h-4 bg-gray-300 rounded-full mr-3"></div>
                        <span className="text-sm">Mock test section (30 min)</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <div className="bg-edu-pearl p-8 rounded-xl border-0 shadow-none">
                <h3 className="text-3xl font-bold text-gray-900 mb-6">Personalized Dashboard</h3>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <div className="w-8 h-8 bg-edu-blue rounded-full flex items-center justify-center mr-4 mt-1">
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/>
                      </svg>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900">Real-time Progress Tracking</h4>
                      <p className="text-gray-600">See your score improvements, accuracy trends, and study streaks</p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center mr-4 mt-1">
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/>
                      </svg>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900">Daily Study Plans</h4>
                      <p className="text-gray-600">Customized daily goals based on your target score and timeline</p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center mr-4 mt-1">
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"/>
                      </svg>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900">Quick Access</h4>
                      <p className="text-gray-600">Jump straight into practice, review mistakes, or take mock tests</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            {/* Practice Interface Preview */}
            <div>
              <div className="bg-edu-pearl p-8 rounded-xl border-0 shadow-none">
                <h3 className="text-3xl font-bold text-gray-900 mb-6">AI-Powered Practice</h3>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <div className="w-8 h-8 bg-edu-blue rounded-full flex items-center justify-center mr-4 mt-1">
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                      </svg>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900">Instant AI Hints</h4>
                      <p className="text-gray-600">Get step-by-step guidance without giving away the answer</p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="w-8 h-8 bg-edu-orange rounded-full flex items-center justify-center mr-4 mt-1">
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 3v2m6-2v2M9 19v2m6-2v2M3 9h2m14 0h2M3 15h2m14 0h2M7 12h10m-9 4h8m-8-8h8"/>
                      </svg>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900">Unlimited Questions Generator</h4>
                      <p className="text-gray-600">Generate endless practice questions tailored to your difficulty level and learning goals</p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center mr-4 mt-1">
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C20.832 18.477 19.246 18 17.5 18c-1.746 0-3.332.477-4.5 1.253"/>
                      </svg>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900">Detailed Explanations</h4>
                      <p className="text-gray-600">Understand the 'why' behind every answer with clear explanations</p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center mr-4 mt-1">
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
                      </svg>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900">Smart Timing</h4>
                      <p className="text-gray-600">Practice with real SAT timing or pause to focus on learning</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <div className="bg-white rounded-2xl overflow-hidden border-0 shadow-none">
                <div className="bg-gradient-to-r from-green-500 to-green-600 px-6 py-4">
                  <div className="flex items-center justify-between">
                    <div className="text-white text-sm font-semibold">Question 3 of 15</div>
                    <div className="text-white text-sm">⏱️ 1:45 remaining</div>
                  </div>
                </div>
                <div className="p-6">
                  <div className="mb-6">
                    <h4 className="text-lg font-semibold mb-4">If 3x + 2 = 14, what is the value of x?</h4>
                    <div className="space-y-3">
                      <button className="w-full text-left p-3 border-0 rounded-lg hover:bg-gray-50 bg-gray-50">
                        A) 2
                      </button>
                      <button className="w-full text-left p-3 border-0 rounded-lg hover:bg-gray-50 bg-gray-50">
                        B) 4
                      </button>
                      <button className="w-full text-left p-3 border-0 rounded-lg hover:bg-gray-50 bg-gray-50">
                        C) 6
                      </button>
                      <button className="w-full text-left p-3 border-0 rounded-lg hover:bg-gray-50 bg-gray-50">
                        D) 8
                      </button>
                    </div>
                  </div>

                  <div className="flex justify-between items-center gap-3">
                    <div className="flex gap-2">
                      <button className="px-4 py-2 text-edu-blue bg-edu-blue-ultralight border-0 rounded-lg hover:bg-edu-blue hover:text-white transition-colors">
                        💡 Ask for Hint
                      </button>
                      <button className="px-4 py-2 text-edu-green bg-edu-green-ultralight border-0 rounded-lg hover:bg-edu-green hover:text-white transition-colors">
                        📚 Show Similar Examples
                      </button>
                    </div>
                    <button className="px-6 py-2 bg-edu-blue text-white rounded-lg hover:bg-edu-blue/90">
                      Submit Answer
                    </button>
                  </div>
                </div>

                {/* AI Chat Preview */}
                <div className="bg-gray-50 p-4 border-t">
                  <div className="text-sm font-semibold text-gray-700 mb-2">💬 AI Tutor</div>
                  <div className="bg-white p-3 rounded-lg text-sm">
                    <div className="text-gray-600">Ask me anything about this question!</div>
                    <div className="mt-2 flex space-x-2">
                      <button className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs">
                        Explain this step
                      </button>
                      <button className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs">
                        Show similar problem
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center">
            <Link to="/signup">
              <Button size="lg" className="bg-blue-600 text-white hover:bg-blue-700 px-24 py-12 text-3xl font-bold hover:transform hover:scale-105 transition-all duration-300">
                Try It Now <ChevronRight className="w-8 h-8 ml-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-gray-900 mb-6">
              Frequently Asked <span className="text-edu-blue">Questions</span>
            </h2>
            <p className="text-xl text-gray-600">
              Everything you need to know about AcePrep
            </p>
          </div>

          <div className="space-y-4">
            {faqData.map((faq, index) => (
              <FAQItem
                key={index}
                question={faq.question}
                answer={faq.answer}
                isOpen={openFAQ === index}
                onToggle={() => toggleFAQ(index)}
              />
            ))}
          </div>


        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            {/* Company Info */}
            <div className="md:col-span-1">
              <div className="text-2xl font-bold mb-4">AcePrep</div>
              <p className="text-gray-400 mb-4 leading-relaxed">
                AI-powered learning platform helping students excel in Algebra, Geometry, and SAT prep with personalized study plans and expert guidance.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                  </svg>
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z"/>
                  </svg>
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.746-1.378l-.747 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.624 0 11.99-5.367 11.99-11.987C24.007 5.367 18.641.001 12.017.001z"/>
                  </svg>
                </a>
              </div>
            </div>

            {/* Product Links */}
            <div>
              <h4 className="text-lg font-semibold mb-4">Product</h4>
              <ul className="space-y-3">
                <li><Link to="/courses" className="text-gray-400 hover:text-white transition-colors">Courses</Link></li>
                <li><Link to="/practice" className="text-gray-400 hover:text-white transition-colors">Practice Questions</Link></li>
                <li><Link to="/mock-tests" className="text-gray-400 hover:text-white transition-colors">Mock Tests</Link></li>
                <li><Link to="/lectures" className="text-gray-400 hover:text-white transition-colors">Video Lectures</Link></li>
                <li><Link to="/progress" className="text-gray-400 hover:text-white transition-colors">Progress Tracking</Link></li>
                <li><Link to="/ai-tutor" className="text-gray-400 hover:text-white transition-colors">AI Tutor</Link></li>
              </ul>
            </div>

            {/* Company Links */}
            <div>
              <h4 className="text-lg font-semibold mb-4">Company</h4>
              <ul className="space-y-3">
                <li><Link to="/about" className="text-gray-400 hover:text-white transition-colors">About Us</Link></li>
                <li><Link to="/careers" className="text-gray-400 hover:text-white transition-colors">Careers</Link></li>
                <li><Link to="/blog" className="text-gray-400 hover:text-white transition-colors">Blog</Link></li>
                <li><Link to="/press" className="text-gray-400 hover:text-white transition-colors">Press</Link></li>
                <li><Link to="/partnerships" className="text-gray-400 hover:text-white transition-colors">Partnerships</Link></li>
                <li><Link to="/investors" className="text-gray-400 hover:text-white transition-colors">Investors</Link></li>
              </ul>
            </div>

            {/* Support & Legal */}
            <div>
              <h4 className="text-lg font-semibold mb-4">Support</h4>
              <ul className="space-y-3">
                <li><Link to="/help" className="text-gray-400 hover:text-white transition-colors">Help Center</Link></li>
                <li><Link to="/contact" className="text-gray-400 hover:text-white transition-colors">Contact Us</Link></li>
                <li><Link to="/community" className="text-gray-400 hover:text-white transition-colors">Community</Link></li>
                <li><Link to="/status" className="text-gray-400 hover:text-white transition-colors">System Status</Link></li>
                <li><Link to="/security" className="text-gray-400 hover:text-white transition-colors">Security</Link></li>
                <li><Link to="/accessibility" className="text-gray-400 hover:text-white transition-colors">Accessibility</Link></li>
              </ul>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="border-t border-gray-700 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <div className="flex flex-wrap gap-6 text-sm text-gray-400 mb-4 md:mb-0">
                <Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
                <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
                <Link to="/cookie-policy" className="hover:text-white transition-colors">Cookie Policy</Link>
                <Link to="/refund-policy" className="hover:text-white transition-colors">Refund Policy</Link>
                <Link to="/dmca" className="hover:text-white transition-colors">DMCA</Link>
              </div>
              <div className="text-sm text-gray-400">
                © 2024 AcePrep, Inc. All rights reserved.
              </div>
            </div>
            <div className="mt-4 text-xs text-gray-500 text-center md:text-left">
              Made with ❤️ for students worldwide • contact@aceprep.com • +1 (555) 123-4567
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}