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
      <section className="py-16 bg-gradient-to-b from-slate-50 to-indigo-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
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
      <section className="py-16 bg-gradient-to-b from-indigo-50 to-gray-50 relative overflow-hidden">
        {/* Background decorations */}
        <div className="absolute top-20 left-10 w-32 h-32 bg-blue-300/20 rounded-full blur-2xl"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-purple-300/20 rounded-full blur-2xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-indigo-300/20 rounded-full blur-xl"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-12">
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
                  <div className="w-full max-w-4xl mx-auto h-96 rounded-2xl overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-500 hover:scale-105">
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
                        <text x="180" y="235" textAnchor="middle" className="text-4xl font-bold" fill="#10b981" fontFamily="Arial">87%</text>
                        <text x="180" y="255" textAnchor="middle" className="text-sm" fill="#64748b" fontFamily="Arial">Complete</text>
                        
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
                        <rect x="20" y="120" width="260" height="320" rx="25" fill="#8b5cf6" stroke="#7c3aed" strokeWidth="3"/>
                        <rect x="35" y="135" width="230" height="290" rx="15" fill="white" opacity="0.05"/>
                        <circle cx="150" cy="180" r="40" fill="white" stroke="#e2e8f0" strokeWidth="3"/>
                        <circle cx="150" cy="180" r="30" fill="#8b5cf6"/>
                        <text x="150" y="190" textAnchor="middle" className="text-xl font-bold" fill="white" fontFamily="Arial">AI</text>
                        <circle cx="135" cy="165" r="3" fill="white" opacity="0.7"/>
                        <circle cx="165" cy="165" r="3" fill="white" opacity="0.7"/>
                        
                        {/* AI Features */}
                        <rect x="40" y="220" width="200" height="45" rx="22" fill="#3b82f6" stroke="#2563eb" strokeWidth="2"/>
                        <circle cx="65" cy="242" r="8" fill="white" opacity="0.3"/>
                        <rect x="85" y="235" width="140" height="8" rx="4" fill="white" opacity="0.2"/>
                        <rect x="85" y="250" width="100" height="6" rx="3" fill="white" opacity="0.3"/>
                        
                        <rect x="40" y="280" width="200" height="45" rx="22" fill="#10b981" stroke="#059669" strokeWidth="2"/>
                        <circle cx="65" cy="302" r="8" fill="white" opacity="0.3"/>
                        <rect x="85" y="295" width="120" height="8" rx="4" fill="white" opacity="0.2"/>
                        <rect x="85" y="310" width="150" height="6" rx="3" fill="white" opacity="0.3"/>
                        
                        <rect x="40" y="340" width="200" height="45" rx="22" fill="#f59e0b" stroke="#d97706" strokeWidth="2"/>
                        <circle cx="65" cy="362" r="8" fill="white" opacity="0.3"/>
                        <rect x="85" y="355" width="130" height="8" rx="4" fill="white" opacity="0.2"/>
                        <rect x="85" y="370" width="110" height="6" rx="3" fill="white" opacity="0.3"/>
                        
                        {/* Answer Options */}
                        <rect x="300" y="120" width="280" height="320" rx="25" fill="#ffffff" stroke="#e2e8f0" strokeWidth="3"/>
                        <rect x="315" y="135" width="250" height="290" rx="15" fill="#f8fafc"/>
                        
                        <rect x="320" y="160" width="240" height="50" rx="15" fill="#f3f4f6" stroke="#d1d5db" strokeWidth="2"/>
                        <circle cx="345" cy="185" r="8" fill="#6b7280"/>
                        <text x="360" y="190" className="text-sm font-medium" fill="#374151" fontFamily="Arial">A) x = 3</text>
                        <rect x="480" y="175" width="60" height="8" rx="4" fill="#e2e8f0"/>
                        
                        <rect x="320" y="230" width="240" height="50" rx="15" fill="#10b981" stroke="#059669" strokeWidth="3"/>
                        <circle cx="345" cy="255" r="8" fill="white"/>
                        <text x="360" y="260" className="text-sm font-medium" fill="white" fontFamily="Arial">B) x = 4</text>
                        <circle cx="530" cy="255" r="15" fill="white"/>
                        <path d="M524 255 L528 259 L537 249" stroke="#10b981" strokeWidth="3" fill="none"/>
                        <rect x="480" y="245" width="40" height="8" rx="4" fill="white" opacity="0.3"/>
                        
                        <rect x="320" y="300" width="240" height="50" rx="15" fill="#f3f4f6" stroke="#d1d5db" strokeWidth="2"/>
                        <circle cx="345" cy="325" r="8" fill="#6b7280"/>
                        <text x="360" y="330" className="text-sm font-medium" fill="#374151" fontFamily="Arial">C) x = 5</text>
                        <rect x="480" y="315" width="50" height="8" rx="4" fill="#e2e8f0"/>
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
                        <rect x="20" y="20" width="165" height="90" rx="20" fill="#10b981" stroke="#059669" strokeWidth="3"/>
                        <rect x="35" y="35" width="135" height="60" rx="12" fill="white" opacity="0.1"/>
                        <circle cx="50" cy="50" r="6" fill="white" opacity="0.4"/>
                        <rect x="65" y="45" width="80" height="8" rx="4" fill="white" opacity="0.3"/>
                        <text x="102" y="75" textAnchor="middle" className="text-2xl font-bold" fill="white" fontFamily="Arial">1450</text>
                        <rect x="50" y="85" width="104" height="6" rx="3" fill="white" opacity="0.2"/>
                        
                        <rect x="210" y="20" width="165" height="90" rx="20" fill="#3b82f6" stroke="#2563eb" strokeWidth="3"/>
                        <rect x="225" y="35" width="135" height="60" rx="12" fill="white" opacity="0.1"/>
                        <circle cx="240" cy="50" r="6" fill="white" opacity="0.4"/>
                        <path d="M235 50 L240 55 L248 45" stroke="white" strokeWidth="2" fill="none" opacity="0.6"/>
                        <text x="292" y="75" textAnchor="middle" className="text-2xl font-bold" fill="white" fontFamily="Arial">+320</text>
                        <rect x="240" y="85" width="104" height="6" rx="3" fill="white" opacity="0.2"/>
                        
                        <rect x="400" y="20" width="165" height="90" rx="20" fill="#f59e0b" stroke="#d97706" strokeWidth="3"/>
                        <rect x="415" y="35" width="135" height="60" rx="12" fill="white" opacity="0.1"/>
                        <circle cx="430" cy="50" r="6" fill="white" opacity="0.4"/>
                        <rect x="445" y="45" width="90" height="8" rx="4" fill="white" opacity="0.3"/>
                        <text x="482" y="75" textAnchor="middle" className="text-2xl font-bold" fill="white" fontFamily="Arial">1600</text>
                        <rect x="430" y="85" width="104" height="6" rx="3" fill="white" opacity="0.2"/>
                        
                        {/* Progress Chart */}
                        <rect x="30" y="140" width="540" height="180" rx="22" fill="#ffffff" stroke="#e2e8f0" strokeWidth="3"/>
                        <rect x="45" y="155" width="510" height="150" rx="15" fill="#f8fafc"/>
                        
                        {/* Chart Grid */}
                        <line x1="60" y1="170" x2="550" y2="170" stroke="#f1f5f9" strokeWidth="2"/>
                        <line x1="60" y1="200" x2="550" y2="200" stroke="#f1f5f9" strokeWidth="2"/>
                        <line x1="60" y1="230" x2="550" y2="230" stroke="#f1f5f9" strokeWidth="2"/>
                        <line x1="60" y1="260" x2="550" y2="260" stroke="#f1f5f9" strokeWidth="2"/>
                        <line x1="60" y1="290" x2="550" y2="290" stroke="#f1f5f9" strokeWidth="2"/>
                        
                        {/* Progress Line */}
                        <path d="M70 280 L130 260 L190 240 L250 220 L310 200 L370 190 L430 180 L520 170" stroke="#10b981" strokeWidth="8" fill="none"/>
                        <path d="M70 280 L130 260 L190 240 L250 220 L310 200 L370 190 L430 180 L520 170" stroke="white" strokeWidth="3" fill="none" opacity="0.3"/>
                        
                        {/* Data Points */}
                        <circle cx="70" cy="280" r="12" fill="#10b981" stroke="white" strokeWidth="3"/>
                        <circle cx="130" cy="260" r="12" fill="#10b981" stroke="white" strokeWidth="3"/>
                        <circle cx="190" cy="240" r="12" fill="#10b981" stroke="white" strokeWidth="3"/>
                        <circle cx="250" cy="220" r="12" fill="#10b981" stroke="white" strokeWidth="3"/>
                        <circle cx="310" cy="200" r="12" fill="#10b981" stroke="white" strokeWidth="3"/>
                        <circle cx="370" cy="190" r="12" fill="#10b981" stroke="white" strokeWidth="3"/>
                        <circle cx="430" cy="180" r="12" fill="#10b981" stroke="white" strokeWidth="3"/>
                        <circle cx="520" cy="170" r="12" fill="#f59e0b" stroke="white" strokeWidth="3"/>
                        
                        {/* Week Labels */}
                        <text x="70" y="310" textAnchor="middle" className="text-xs" fill="#64748b" fontFamily="Arial">W1</text>
                        <text x="190" y="310" textAnchor="middle" className="text-xs" fill="#64748b" fontFamily="Arial">W3</text>
                        <text x="310" y="310" textAnchor="middle" className="text-xs" fill="#64748b" fontFamily="Arial">W5</text>
                        <text x="430" y="310" textAnchor="middle" className="text-xs" fill="#64748b" fontFamily="Arial">W7</text>
                        
                        {/* Achievement Badge */}
                        <rect x="30" y="350" width="540" height="50" rx="15" fill="#10b981" stroke="#059669" strokeWidth="3"/>
                        <rect x="45" y="365" width="510" height="20" rx="10" fill="white" opacity="0.1"/>
                        <circle cx="80" cy="375" r="18" fill="white" stroke="#10b981" strokeWidth="2"/>
                        <circle cx="80" cy="375" r="12" fill="#10b981"/>
                        <text x="80" y="382" textAnchor="middle" className="text-sm font-bold" fill="white" fontFamily="Arial">✓</text>
                        <rect x="110" y="365" width="200" height="12" rx="6" fill="white" opacity="0.2"/>
                        <rect x="320" y="370" width="150" height="8" rx="4" fill="white" opacity="0.3"/>
                        <circle cx="500" cy="375" r="8" fill="white" opacity="0.4"/>
                      </svg>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="flex justify-center mt-16">
            <Link to="/signup">
              <Button size="lg" className="bg-edu-blue hover:bg-edu-blue/90 text-white px-16 py-8 text-2xl font-bold shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all duration-300">
                Start Now
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Validation & Trust Markers */}
      <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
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
      <footer className="bg-edu-gray-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            {/* Company Info */}
            <div className="md:col-span-1">
              <div className="text-2xl font-bold mb-4">AcePrep</div>
              <p className="text-gray-400 mb-4 leading-relaxed">
                AI-powered mathematics learning platform helping students excel in Algebra, Geometry, and SAT prep with personalized study plans and expert guidance.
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