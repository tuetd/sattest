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
  ChevronRight
} from "lucide-react";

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
    <div ref={ref} className="text-4xl font-bold text-black mb-2">
      {prefix}{count.toLocaleString()}{suffix}
    </div>
  );
}

export default function Landing() {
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
      title: "Free Lecture Notes & Review Materials Included",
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
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-white shadow-sm border-b sticky top-0 z-50">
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
                <Button variant="ghost" className="text-gray-700 hover:text-blue-600 font-medium">
                  Log In
                </Button>
              </Link>
              <Link to="/signup">
                <Button className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-2">
                  Sign Up
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-blue-200 to-blue-50 py-24 relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 bg-grid-white/[0.1] [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))]" />
        <div className="absolute top-10 right-10 w-72 h-72 bg-gradient-to-l from-blue-400/30 to-indigo-400/30 rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-10 w-96 h-96 bg-gradient-to-r from-purple-400/35 to-blue-400/35 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r from-indigo-400/25 to-purple-400/25 rounded-full blur-2xl" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <div className="mb-6 leading-tight">
              <div className="text-5xl md:text-6xl font-bold text-gray-800 mb-3">Study Less.</div>
              <div className="text-7xl md:text-8xl font-black" style={{ background: 'linear-gradient(to right, #10b981, #3b82f6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                Score More
              </div>
            </div>
            
            <p className="text-xl text-gray-700 mb-8 leading-relaxed max-w-3xl mx-auto">
              No random drills. No generic reviews. Every session is designed to improve your score. 
              Our system learns what you need and gives you only the most effective questions and lessons.
            </p>
            
            <div className="flex justify-center mb-8">
              <Link to="/signup">
                <Button size="lg" className="bg-blue-600 text-white hover:bg-blue-700 px-16 py-8 text-2xl font-bold shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all duration-300">
                  Increase Your Score Now <ChevronRight className="w-6 h-6 ml-3" />
                </Button>
              </Link>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mt-10">
              <div className="text-center p-8">
                <div className="text-gray-800 font-bold text-lg leading-tight">Unlimited Practice Questions</div>
              </div>
              <div className="text-center p-8">
                <div className="text-gray-800 font-bold text-lg leading-tight">Significant Score Boost in Under 3 Weeks</div>
              </div>
              <div className="text-center p-8">
                <div className="text-gray-800 font-bold text-lg leading-tight">On-Demand Tutor Support</div>
              </div>
            </div>

            {/* Statistics */}
            <div className="grid md:grid-cols-3 gap-8 mt-3">
              <div className="text-center p-6 bg-white/95 rounded-xl backdrop-blur-sm shadow-2xl hover:shadow-3xl transition-all duration-300 border border-white/30 hover:scale-105 hover:-translate-y-1">
                <AnimatedCounter end={87} suffix="%" duration={1200} />
                <div className="text-lg font-semibold text-gray-700">Students improved within 4 weeks</div>
              </div>
              <div className="text-center p-6 bg-white/95 rounded-xl backdrop-blur-sm shadow-2xl hover:shadow-3xl transition-all duration-300 border border-white/30 hover:scale-105 hover:-translate-y-1">
                <AnimatedCounter end={320} prefix="+" duration={1000} />
                <div className="text-lg font-semibold text-gray-700">Average point increase</div>
              </div>
              <div className="text-center p-6 bg-white/95 rounded-xl backdrop-blur-sm shadow-2xl hover:shadow-3xl transition-all duration-300 border border-white/30 hover:scale-105 hover:-translate-y-1">
                <AnimatedCounter end={15000} suffix="+" duration={1500} />
                <div className="text-lg font-semibold text-gray-700">Students helped</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof & Reviews */}
      <section className="py-14 bg-gradient-to-b from-blue-50 to-slate-50 -mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 pt-16">
            <h2 className="text-5xl font-bold text-gray-900 mb-4">
              Proven Results from <span className="text-edu-green">Real Students</span>
            </h2>
          </div>

          {/* Student Testimonials */}
          <div className="text-center mb-8">
            <Badge variant="secondary" className="px-6 py-3 text-base font-medium">
              Used by students across top-performing districts and competitive schools
            </Badge>
          </div>
          <div className="relative overflow-hidden mb-16">
            <div className="flex animate-scroll gap-8" style={{
              width: `${testimonials.length * 320}px`,
              animationDuration: `${testimonials.length * 6.8}s`
            }}>
              {testimonials.concat(testimonials).map((testimonial, index) => (
                <Card key={index} className="bg-white shadow-lg hover:shadow-xl transition-shadow duration-300 flex-shrink-0 w-80">
                  <CardContent className="p-6">
                    <div className="flex items-center mb-4">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          className={`w-5 h-5 ${
                            i < testimonial.rating 
                              ? 'text-yellow-400 fill-current' 
                              : 'text-gray-300'
                          }`} 
                        />
                      ))}
                    </div>
                    <blockquote className="text-edu-gray-700 mb-4 italic">
                      "{testimonial.quote}"
                    </blockquote>
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-semibold text-edu-gray-800">{testimonial.name}</div>
                        <div className="text-sm text-edu-gray-600">{testimonial.grade}</div>
                      </div>
                      <Badge variant="secondary" className="bg-edu-green/10 text-edu-green border-edu-green/20">
                        {testimonial.improvement}
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Parent & Teacher Quotes */}
          <div className="grid md:grid-cols-2 gap-8">
            {parentQuotes.map((quote, index) => (
              <Card key={index} className="bg-white/80 backdrop-blur-sm">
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

      {/* Key Benefits */}
      <section className="py-14 bg-gradient-to-b from-slate-50 to-indigo-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-gray-900 mb-4">
              Everything You Need to <span className="text-edu-blue">Excel</span>
            </h2>
            <p className="text-xl text-edu-gray-600 max-w-2xl mx-auto">
              Comprehensive tools and features designed to maximize your learning efficiency and test performance
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <Card key={index} className="p-8 border-0 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 bg-gradient-to-br from-white to-gray-50">
                <CardContent className="p-0">
                  <div className="text-center">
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

      {/* How It Works */}
      <section className="py-20 bg-gradient-to-b from-indigo-50 to-gray-50 relative overflow-hidden">
        {/* Background decorations */}
        <div className="absolute top-20 left-10 w-32 h-32 bg-blue-300/20 rounded-full blur-2xl"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-purple-300/20 rounded-full blur-2xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-indigo-300/20 rounded-full blur-xl"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pt-16">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-bold text-gray-900 mb-4">
              How It <span className="text-edu-blue">Works</span>
            </h2>
            <p className="text-xl text-gray-700 max-w-2xl mx-auto">
              Get started in minutes with our proven 4-step process
            </p>
          </div>

          <div className="space-y-16">
            {howItWorks.map((step, index) => (
              <div key={index} className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
                {/* Content Side */}
                <div className={`lg:w-1/3 text-center lg:text-left ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    {step.title.replace(/^\d+\.\s*/, '')}
                  </h3>
                  <p className="text-lg text-gray-700 leading-relaxed mb-6">
                    {step.description}
                  </p>
                  {index < howItWorks.length - 1 && (
                    <div className="flex justify-center lg:justify-start">
                      <div className="w-12 h-1 bg-gradient-to-r from-edu-blue to-edu-green rounded-full"></div>
                    </div>
                  )}
                </div>

                {/* Screenshot Side */}
                <div className={`lg:w-2/3 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <div className="w-full max-w-4xl mx-auto h-96 bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl overflow-hidden shadow-2xl border border-gray-300 hover:shadow-3xl transition-all duration-500 hover:scale-105">
                    {index === 0 && (
                      <svg className="w-full h-full" viewBox="0 0 600 480" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                          <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#e0f2fe"/>
                            <stop offset="100%" stopColor="#f0f9ff"/>
                          </linearGradient>
                        </defs>
                        <rect width="600" height="480" fill="url(#bgGrad)"/>
                        
                        {/* Header */}
                        <rect x="30" y="30" width="540" height="70" rx="16" fill="#3b82f6"/>
                        <text x="300" y="75" textAnchor="middle" className="text-3xl font-bold" fill="white" fontFamily="Arial">Take Quick Assessment</text>
                        
                        {/* Progress Circle */}
                        <circle cx="180" cy="210" r="65" fill="#ffffff" stroke="#e2e8f0" strokeWidth="5"/>
                        <circle cx="180" cy="210" r="50" fill="none" stroke="#e2e8f0" strokeWidth="12"/>
                        <circle cx="180" cy="210" r="50" fill="none" stroke="#10b981" strokeWidth="12" 
                                strokeDasharray="272" strokeDashoffset="35" transform="rotate(-90 180 210)"/>
                        <text x="180" y="200" textAnchor="middle" className="text-4xl font-bold" fill="#10b981" fontFamily="Arial">87%</text>
                        <text x="180" y="230" textAnchor="middle" className="text-lg" fill="#6b7280" fontFamily="Arial">Complete</text>
                        
                        {/* Stats Cards */}
                        <rect x="330" y="150" width="210" height="45" rx="8" fill="#ffffff" stroke="#e2e8f0" strokeWidth="2"/>
                        <circle cx="350" cy="172" r="12" fill="#3b82f6"/>
                        <text x="375" y="180" className="text-lg font-medium" fill="#374151" fontFamily="Arial">Math Skills: Advanced</text>
                        
                        <rect x="330" y="210" width="210" height="45" rx="8" fill="#ffffff" stroke="#e2e8f0" strokeWidth="2"/>
                        <circle cx="350" cy="232" r="12" fill="#f59e0b"/>
                        <text x="375" y="240" className="text-lg font-medium" fill="#374151" fontFamily="Arial">Weak Areas: 3</text>
                        
                        <rect x="330" y="270" width="210" height="45" rx="8" fill="#ffffff" stroke="#e2e8f0" strokeWidth="2"/>
                        <circle cx="350" cy="292" r="12" fill="#10b981"/>
                        <text x="375" y="300" className="text-lg font-medium" fill="#374151" fontFamily="Arial">Ready for SAT</text>
                        
                        {/* CTA Button */}
                        <rect x="120" y="360" width="360" height="75" rx="16" fill="#3b82f6"/>
                        <text x="300" y="410" textAnchor="middle" className="text-2xl font-bold" fill="white" fontFamily="Arial">Generate Study Plan</text>
                      </svg>
                    )}
                    {index === 1 && (
                      <svg className="w-full h-full" viewBox="0 0 600 480" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                          <linearGradient id="bgGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#f0fdf4"/>
                            <stop offset="100%" stopColor="#ecfdf5"/>
                          </linearGradient>
                        </defs>
                        <rect width="600" height="480" fill="url(#bgGrad2)"/>
                        
                        {/* Header */}
                        <rect x="30" y="30" width="540" height="60" rx="12" fill="#10b981"/>
                        <text x="300" y="70" textAnchor="middle" className="text-2xl font-bold" fill="white" fontFamily="Arial">Your Personal Study Plan</text>
                        
                        {/* Timeline */}
                        <line x1="90" y1="150" x2="90" y2="390" stroke="#d1d5db" strokeWidth="4"/>
                        
                        {/* Week 1-3: Algebra */}
                        <circle cx="90" cy="180" r="18" fill="#10b981"/>
                        <text x="97" y="188" className="text-lg font-bold" fill="white" fontFamily="Arial">1</text>
                        <rect x="135" y="150" width="420" height="60" rx="12" fill="#10b981" opacity="0.15"/>
                        <rect x="150" y="162" width="90" height="36" rx="6" fill="#10b981"/>
                        <text x="195" y="185" textAnchor="middle" className="text-lg font-bold" fill="white" fontFamily="Arial">Algebra</text>
                        <text x="270" y="177" className="text-xl font-semibold" fill="#065f46" fontFamily="Arial">Linear Equations & Inequalities</text>
                        <text x="270" y="198" className="text-lg" fill="#059669" fontFamily="Arial">3 weeks • 15 lessons • 45 practice sets</text>
                        
                        {/* Week 4-5: Geometry */}
                        <circle cx="90" cy="270" r="18" fill="#3b82f6"/>
                        <text x="97" y="278" className="text-lg font-bold" fill="white" fontFamily="Arial">2</text>
                        <rect x="135" y="240" width="420" height="60" rx="12" fill="#3b82f6" opacity="0.15"/>
                        <rect x="150" y="252" width="105" height="36" rx="6" fill="#3b82f6"/>
                        <text x="202" y="275" textAnchor="middle" className="text-lg font-bold" fill="white" fontFamily="Arial">Geometry</text>
                        <text x="278" y="267" className="text-xl font-semibold" fill="#1e40af" fontFamily="Arial">Triangles & Circle Theorems</text>
                        <text x="278" y="288" className="text-lg" fill="#2563eb" fontFamily="Arial">2 weeks • 10 lessons • 30 practice sets</text>
                        
                        {/* Week 6: Practice Tests */}
                        <circle cx="90" cy="360" r="18" fill="#f59e0b"/>
                        <text x="97" y="368" className="text-lg font-bold" fill="white" fontFamily="Arial">3</text>
                        <rect x="135" y="330" width="420" height="60" rx="12" fill="#f59e0b" opacity="0.15"/>
                        <rect x="150" y="342" width="120" height="36" rx="6" fill="#f59e0b"/>
                        <text x="210" y="365" textAnchor="middle" className="text-lg font-bold" fill="white" fontFamily="Arial">Mock Tests</text>
                        <text x="292" y="357" className="text-xl font-semibold" fill="#92400e" fontFamily="Arial">Full-Length SAT Practice</text>
                        <text x="292" y="378" className="text-lg" fill="#d97706" fontFamily="Arial">1 week • 3 tests • Performance analysis</text>
                      </svg>
                    )}
                    {index === 2 && (
                      <svg className="w-full h-full" viewBox="0 0 600 480" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                          <linearGradient id="bgGrad3" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#fdf4ff"/>
                            <stop offset="100%" stopColor="#faf5ff"/>
                          </linearGradient>
                        </defs>
                        <rect width="600" height="480" fill="url(#bgGrad3)"/>
                        
                        {/* Question Panel */}
                        <rect x="30" y="30" width="540" height="120" rx="16" fill="#ffffff" stroke="#e2e8f0" strokeWidth="3"/>
                        <circle cx="75" cy="60" r="18" fill="#8b5cf6"/>
                        <text x="75" y="68" textAnchor="middle" className="text-lg font-bold" fill="white" fontFamily="Arial">Q</text>
                        <text x="112" y="60" className="text-lg font-medium" fill="#6b7280" fontFamily="Arial">Question 5 of 20</text>
                        <text x="60" y="98" className="text-2xl font-semibold" fill="#374151" fontFamily="Arial">Solve: 2x + 5 = 13</text>
                        <text x="60" y="128" className="text-xl" fill="#6b7280" fontFamily="Arial">What is the value of x?</text>
                        
                        {/* AI Assistant Panel */}
                        <rect x="30" y="180" width="255" height="270" rx="16" fill="#8b5cf6" opacity="0.1" stroke="#8b5cf6" strokeWidth="3"/>
                        <circle cx="157" cy="217" r="30" fill="#8b5cf6"/>
                        <text x="157" y="228" textAnchor="middle" className="text-2xl font-bold" fill="white" fontFamily="Arial">AI</text>
                        <text x="157" y="262" textAnchor="middle" className="text-xl font-bold" fill="#7c3aed" fontFamily="Arial">Smart Assistant</text>
                        
                        {/* AI Features */}
                        <rect x="52" y="285" width="210" height="38" rx="18" fill="#3b82f6"/>
                        <circle cx="72" cy="304" r="9" fill="white"/>
                        <text x="72" y="309" textAnchor="middle" className="text-sm font-bold" fill="#3b82f6" fontFamily="Arial">?</text>
                        <text x="90" y="312" className="text-lg font-medium" fill="white" fontFamily="Arial">Get Step Hint</text>
                        
                        <rect x="52" y="338" width="210" height="38" rx="18" fill="#10b981"/>
                        <circle cx="72" cy="357" r="9" fill="white"/>
                        <text x="72" y="362" textAnchor="middle" className="text-sm font-bold" fill="#10b981" fontFamily="Arial">!</text>
                        <text x="90" y="365" className="text-lg font-medium" fill="white" fontFamily="Arial">Explain Solution</text>
                        
                        <rect x="52" y="390" width="210" height="38" rx="18" fill="#f59e0b"/>
                        <circle cx="72" cy="409" r="9" fill="white"/>
                        <text x="72" y="414" textAnchor="middle" className="text-sm font-bold" fill="#f59e0b" fontFamily="Arial">≈</text>
                        <text x="90" y="417" className="text-lg font-medium" fill="white" fontFamily="Arial">Similar Example</text>
                        
                        {/* Answer Options */}
                        <rect x="315" y="180" width="255" height="270" rx="16" fill="#ffffff" stroke="#e2e8f0" strokeWidth="3"/>
                        <text x="442" y="217" textAnchor="middle" className="text-xl font-bold" fill="#374151" fontFamily="Arial">Select Answer:</text>
                        
                        <rect x="345" y="248" width="195" height="45" rx="12" fill="#f3f4f6" stroke="#d1d5db"/>
                        <text x="352" y="275" className="text-xl font-medium" fill="#374151" fontFamily="Arial">A) x = 3</text>
                        
                        <rect x="345" y="308" width="195" height="45" rx="12" fill="#dcfce7" stroke="#10b981" strokeWidth="3"/>
                        <text x="352" y="335" className="text-xl font-medium" fill="#166534" fontFamily="Arial">B) x = 4</text>
                        <circle cx="517" cy="330" r="12" fill="#10b981"/>
                        <path d="M511 330 L516 335 L525 324" stroke="white" strokeWidth="3" fill="none"/>
                        
                        <rect x="345" y="368" width="195" height="45" rx="12" fill="#f3f4f6" stroke="#d1d5db"/>
                        <text x="352" y="395" className="text-xl font-medium" fill="#374151" fontFamily="Arial">C) x = 5</text>
                      </svg>
                    )}
                    {index === 3 && (
                      <svg className="w-full h-full" viewBox="0 0 600 480" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                          <linearGradient id="bgGrad4" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#f0fdfa"/>
                            <stop offset="100%" stopColor="#f0fdf4"/>
                          </linearGradient>
                        </defs>
                        <rect width="600" height="480" fill="url(#bgGrad4)"/>
                        
                        {/* Header Stats */}
                        <rect x="30" y="30" width="165" height="90" rx="12" fill="#ffffff" stroke="#e2e8f0" strokeWidth="2"/>
                        <text x="112" y="60" textAnchor="middle" className="text-lg font-medium" fill="#6b7280" fontFamily="Arial">Current Score</text>
                        <text x="112" y="90" textAnchor="middle" className="text-3xl font-bold" fill="#10b981" fontFamily="Arial">1450</text>
                        
                        <rect x="217" y="30" width="166" height="90" rx="12" fill="#ffffff" stroke="#e2e8f0" strokeWidth="2"/>
                        <text x="300" y="60" textAnchor="middle" className="text-lg font-medium" fill="#6b7280" fontFamily="Arial">Improvement</text>
                        <text x="300" y="90" textAnchor="middle" className="text-3xl font-bold" fill="#3b82f6" fontFamily="Arial">+320</text>
                        
                        <rect x="405" y="30" width="165" height="90" rx="12" fill="#ffffff" stroke="#e2e8f0" strokeWidth="2"/>
                        <text x="487" y="60" textAnchor="middle" className="text-lg font-medium" fill="#6b7280" fontFamily="Arial">Target</text>
                        <text x="487" y="90" textAnchor="middle" className="text-3xl font-bold" fill="#f59e0b" fontFamily="Arial">1600</text>
                        
                        {/* Progress Chart */}
                        <rect x="45" y="150" width="510" height="225" rx="12" fill="#ffffff" stroke="#e2e8f0" strokeWidth="2"/>
                        <text x="300" y="188" textAnchor="middle" className="text-xl font-bold" fill="#374151" fontFamily="Arial">8-Week Progress Journey</text>
                        
                        {/* Chart Grid */}
                        <line x1="75" y1="210" x2="525" y2="210" stroke="#f3f4f6" strokeWidth="2"/>
                        <line x1="75" y1="255" x2="525" y2="255" stroke="#f3f4f6" strokeWidth="2"/>
                        <line x1="75" y1="300" x2="525" y2="300" stroke="#f3f4f6" strokeWidth="2"/>
                        <line x1="75" y1="345" x2="525" y2="345" stroke="#f3f4f6" strokeWidth="2"/>
                        
                        {/* Progress Line */}
                        <path d="M90 330 L150 300 L210 270 L270 247 L330 225 L390 217 L450 213 L510 210" stroke="#10b981" strokeWidth="6" fill="none"/>
                        
                        {/* Data Points */}
                        <circle cx="90" cy="330" r="8" fill="#10b981"/>
                        <circle cx="150" cy="300" r="8" fill="#10b981"/>
                        <circle cx="210" cy="270" r="8" fill="#10b981"/>
                        <circle cx="270" cy="247" r="8" fill="#10b981"/>
                        <circle cx="330" cy="225" r="8" fill="#10b981"/>
                        <circle cx="390" cy="217" r="8" fill="#10b981"/>
                        <circle cx="450" cy="213" r="8" fill="#10b981"/>
                        <circle cx="510" cy="210" r="8" fill="#f59e0b"/>
                        
                        {/* Week Labels */}
                        <text x="90" y="368" textAnchor="middle" className="text-base" fill="#6b7280" fontFamily="Arial">Week 1</text>
                        <text x="210" y="368" textAnchor="middle" className="text-base" fill="#6b7280" fontFamily="Arial">Week 3</text>
                        <text x="330" y="368" textAnchor="middle" className="text-base" fill="#6b7280" fontFamily="Arial">Week 5</text>
                        <text x="450" y="368" textAnchor="middle" className="text-base" fill="#6b7280" fontFamily="Arial">Week 7</text>
                        
                        {/* Achievement Badges */}
                        <rect x="45" y="405" width="510" height="45" rx="9" fill="#10b981" opacity="0.1"/>
                        <circle cx="90" cy="427" r="12" fill="#10b981"/>
                        <text x="90" y="433" textAnchor="middle" className="text-base font-bold" fill="white" fontFamily="Arial">✓</text>
                        <text x="120" y="433" className="text-lg font-medium" fill="#065f46" fontFamily="Arial">Algebra Mastered • Geometry Expert • Mock Test Champion</text>
                      </svg>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="flex justify-center">
            <Link to="/signup">
              <Button size="lg" className="bg-edu-blue hover:bg-edu-blue/90 text-white px-16 py-8 text-2xl font-bold shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all duration-300">
                Start Now
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Validation & Trust Markers */}
      <section className="py-14 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-gray-900 mb-4">
              Trusted by <span className="text-edu-blue">Education Professionals</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-8 bg-white/95 rounded-xl backdrop-blur-sm shadow-2xl hover:shadow-3xl transition-all duration-300 border border-white/30 hover:scale-105">
              <h3 className="text-xl font-semibold text-gray-700">
                Backed by former SAT instructors
              </h3>
            </div>

            <div className="text-center p-8 bg-white/95 rounded-xl backdrop-blur-sm shadow-2xl hover:shadow-3xl transition-all duration-300 border border-white/30 hover:scale-105">
              <h3 className="text-xl font-semibold text-gray-700">
                Built by certified engineers and educators
              </h3>
            </div>

            <div className="text-center p-8 bg-white/95 rounded-xl backdrop-blur-sm shadow-2xl hover:shadow-3xl transition-all duration-300 border border-white/30 hover:scale-105">
              <h3 className="text-xl font-semibold text-gray-700">
                Trusted by top teachers and academic coaches
              </h3>
            </div>
          </div>
        </div>
      </section>


      {/* Footer */}
      <footer className="bg-edu-gray-800 text-white py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="text-lg font-bold mb-3">AcePrep</div>
            <div className="flex flex-wrap justify-center gap-4 text-sm mb-3">
              <Link to="/terms" className="text-gray-400 hover:text-white">Terms</Link>
              <Link to="/privacy" className="text-gray-400 hover:text-white">Privacy</Link>
              <Link to="/contact" className="text-gray-400 hover:text-white">Contact</Link>
            </div>
            <div className="text-xs text-gray-400">
              © 2024 AcePrep. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}