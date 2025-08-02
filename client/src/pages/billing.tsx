import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import Navigation from "@/components/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { 
  CreditCard, 
  Calendar, 
  CheckCircle, 
  Gift, 
  Download,
  AlertCircle,
  Crown,
  Zap,
  Users,
  BookOpen,
  Target,
  MessageSquare,
  BarChart3
} from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";

interface PlanFeature {
  name: string;
  included: boolean;
}

interface Plan {
  id: string;
  name: string;
  price: number;
  billingCycle: 'monthly' | 'yearly';
  features: PlanFeature[];
  popular?: boolean;
  current?: boolean;
}

interface PaymentHistory {
  id: string;
  amount: number;
  date: string;
  status: 'paid' | 'pending' | 'failed';
  plan: string;
  invoiceUrl: string;
}

interface PaymentMethod {
  id: string;
  type: 'card' | 'paypal';
  last4?: string;
  brand?: string;
  expiryMonth?: number;
  expiryYear?: number;
  email?: string;
  isDefault: boolean;
}

export default function Billing() {
  const [selectedPlan, setSelectedPlan] = useState<string>('');
  const [couponCode, setCouponCode] = useState('');
  const [showAddPayment, setShowAddPayment] = useState(false);

  // Mock current subscription data
  const currentSubscription = {
    plan: 'Free',
    status: 'active',
    renewalDate: null,
    cancelDate: null
  };

  // Mock plans data
  const plans: Plan[] = [
    {
      id: 'free',
      name: 'Free',
      price: 0,
      billingCycle: 'monthly',
      current: true,
      features: [
        { name: 'Basic practice questions', included: true },
        { name: 'Limited mock tests (2/month)', included: true },
        { name: 'Basic progress tracking', included: true },
        { name: 'Community support', included: true },
        { name: 'AI tutoring assistance', included: false },
        { name: 'Unlimited mock tests', included: false },
        { name: 'Advanced analytics', included: false },
        { name: 'Priority support', included: false },
        { name: 'Custom study plans', included: false }
      ]
    },
    {
      id: 'monthly',
      name: 'Premium Monthly',
      price: 30,
      billingCycle: 'monthly',
      popular: true,
      features: [
        { name: 'All practice questions', included: true },
        { name: 'Unlimited mock tests', included: true },
        { name: 'AI tutoring assistance', included: true },
        { name: 'Advanced progress analytics', included: true },
        { name: 'Custom study plans', included: true },
        { name: 'Priority email support', included: true },
        { name: 'Performance insights', included: true },
        { name: 'Goal tracking & recommendations', included: true },
        { name: 'Downloadable reports', included: true }
      ]
    },
    {
      id: 'yearly',
      name: 'Premium Yearly',
      price: 300,
      billingCycle: 'yearly',
      features: [
        { name: 'All Premium Monthly features', included: true },
        { name: '2 months free (save $60/year)', included: true },
        { name: 'Exclusive yearly insights report', included: true },
        { name: 'Priority phone support', included: true },
        { name: 'Early access to new features', included: true },
        { name: 'Advanced AI tutor modes', included: true },
        { name: 'Personalized coaching sessions', included: true },
        { name: 'Competition prep materials', included: true },
        { name: 'Parent progress reports', included: true }
      ]
    }
  ];

  // Mock payment history
  const paymentHistory: PaymentHistory[] = [
    {
      id: 'inv-001',
      amount: 0,
      date: '2024-12-01',
      status: 'paid',
      plan: 'Free Plan',
      invoiceUrl: '#'
    }
  ];

  // Mock payment methods
  const paymentMethods: PaymentMethod[] = [];

  const handlePlanChange = (planId: string) => {
    setSelectedPlan(planId);
    const plan = plans.find(p => p.id === planId);
    
    if (plan) {
      toast({
        title: "Plan Selected",
        description: `You've selected the ${plan.name} plan for $${plan.price}/${plan.billingCycle === 'yearly' ? 'year' : 'month'}.`
      });
    }
  };

  const handleUpgrade = () => {
    if (!selectedPlan) {
      toast({
        title: "No Plan Selected",
        description: "Please select a plan to upgrade.",
        variant: "destructive"
      });
      return;
    }

    // Mock upgrade process
    toast({
      title: "Redirecting to Payment",
      description: "You'll be redirected to complete your payment."
    });
  };

  const handleCancelSubscription = () => {
    toast({
      title: "Subscription Cancelled",
      description: "Your subscription will remain active until the end of the current billing period."
    });
  };

  const handleApplyCoupon = () => {
    if (!couponCode.trim()) {
      toast({
        title: "Invalid Coupon",
        description: "Please enter a valid coupon code.",
        variant: "destructive"
      });
      return;
    }

    // Mock coupon validation
    const validCoupons = ['STUDENT20', 'WELCOME10', 'SAVE15'];
    
    if (validCoupons.includes(couponCode.toUpperCase())) {
      toast({
        title: "Coupon Applied!",
        description: `Discount applied successfully with code: ${couponCode.toUpperCase()}`
      });
      setCouponCode('');
    } else {
      toast({
        title: "Invalid Coupon",
        description: "This coupon code is not valid or has expired.",
        variant: "destructive"
      });
    }
  };

  const getPlanIcon = (planId: string) => {
    switch (planId) {
      case 'free': return <BookOpen className="w-6 h-6" />;
      case 'monthly': return <Zap className="w-6 h-6" />;
      case 'yearly': return <Crown className="w-6 h-6" />;
      default: return <Target className="w-6 h-6" />;
    }
  };

  return (
    <div className="min-h-screen bg-edu-gray-50">
      <Navigation />
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-edu-gray-800 mb-2">Billing & Subscription</h1>
          <p className="text-xl text-edu-gray-600">Manage your subscription and payment details</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Plan Selection */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Choose Your Plan</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4">
                  {plans.map((plan) => (
                    <div
                      key={plan.id}
                      className={`relative p-6 border-2 rounded-lg cursor-pointer transition-all ${
                        selectedPlan === plan.id 
                          ? 'border-edu-blue bg-edu-light-blue' 
                          : plan.current
                          ? 'border-edu-green bg-green-50'
                          : 'border-edu-gray-200 hover:border-edu-gray-300'
                      } ${plan.popular ? 'ring-2 ring-edu-blue ring-offset-2' : ''}`}
                      onClick={() => !plan.current && handlePlanChange(plan.id)}
                    >
                      {plan.popular && (
                        <Badge className="absolute -top-2 left-6 bg-edu-blue">Most Popular</Badge>
                      )}
                      
                      {plan.current && (
                        <Badge className="absolute -top-2 left-6 bg-edu-green">Current Plan</Badge>
                      )}

                      <div className="flex items-start justify-between">
                        <div className="flex items-center space-x-4">
                          <div className={`p-3 rounded-lg ${
                            plan.id === 'free' ? 'bg-gray-100' :
                            plan.id === 'monthly' ? 'bg-edu-light-blue' : 'bg-yellow-100'
                          }`}>
                            {getPlanIcon(plan.id)}
                          </div>
                          <div>
                            <h3 className="text-xl font-bold">{plan.name}</h3>
                            <div className="flex items-baseline space-x-1">
                              <span className="text-3xl font-bold">${plan.price}</span>
                              <span className="text-edu-gray-600">
                                /{plan.billingCycle === 'yearly' ? 'year' : 'month'}
                              </span>
                            </div>
                            {plan.billingCycle === 'yearly' && plan.price > 0 && (
                              <p className="text-sm text-green-600 font-medium">Save $60 per year!</p>
                            )}
                          </div>
                        </div>
                        
                        {selectedPlan === plan.id && (
                          <CheckCircle className="w-6 h-6 text-edu-blue" />
                        )}
                      </div>

                      <div className="mt-4 grid grid-cols-2 gap-2">
                        {plan.features.slice(0, 6).map((feature, idx) => (
                          <div key={idx} className="flex items-center space-x-2">
                            <CheckCircle className={`w-4 h-4 ${
                              feature.included ? 'text-green-500' : 'text-gray-300'
                            }`} />
                            <span className={`text-sm ${
                              feature.included ? 'text-edu-gray-700' : 'text-gray-400'
                            }`}>
                              {feature.name}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                {selectedPlan && selectedPlan !== 'free' && (
                  <div className="mt-6 p-4 bg-edu-light-blue rounded-lg">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-semibold">Ready to upgrade?</h4>
                        <p className="text-sm text-edu-gray-600">
                          Unlock all premium features and boost your learning
                        </p>
                      </div>
                      <Button onClick={handleUpgrade} className="bg-edu-blue hover:bg-blue-700">
                        Upgrade Now
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Payment History */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Calendar className="w-5 h-5" />
                  <span>Payment History</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                {paymentHistory.length > 0 ? (
                  <div className="space-y-4">
                    {paymentHistory.map((payment) => (
                      <div key={payment.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center space-x-4">
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                            payment.status === 'paid' ? 'bg-green-100 text-green-600' :
                            payment.status === 'pending' ? 'bg-yellow-100 text-yellow-600' :
                            'bg-red-100 text-red-600'
                          }`}>
                            <CreditCard className="w-5 h-5" />
                          </div>
                          <div>
                            <h4 className="font-semibold">{payment.plan}</h4>
                            <p className="text-sm text-edu-gray-600">{payment.date}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-4">
                          <div className="text-right">
                            <div className="font-semibold">${payment.amount}</div>
                            <Badge variant={
                              payment.status === 'paid' ? 'default' :
                              payment.status === 'pending' ? 'secondary' : 'destructive'
                            }>
                              {payment.status}
                            </Badge>
                          </div>
                          <Button variant="outline" size="sm">
                            <Download className="w-4 h-4 mr-2" />
                            Invoice
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-edu-gray-500">
                    <CreditCard className="w-12 h-12 mx-auto mb-4 opacity-50" />
                    <p>No payment history available</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Current Plan Status */}
            <Card>
              <CardHeader>
                <CardTitle>Current Plan</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center space-y-4">
                  <div className="w-16 h-16 bg-edu-light-blue rounded-full flex items-center justify-center mx-auto">
                    <BookOpen className="w-8 h-8 text-edu-blue" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">{currentSubscription.plan}</h3>
                    <p className="text-edu-gray-600">
                      {currentSubscription.plan === 'Free' ? 'No expiration' : 'Active subscription'}
                    </p>
                  </div>
                  
                  {currentSubscription.plan !== 'Free' && (
                    <>
                      <Separator />
                      <div className="space-y-2">
                        <Button variant="outline" className="w-full">
                          Manage Subscription
                        </Button>
                        <Button 
                          variant="destructive" 
                          className="w-full"
                          onClick={handleCancelSubscription}
                        >
                          Cancel Subscription
                        </Button>
                      </div>
                    </>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Payment Methods */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <CreditCard className="w-5 h-5" />
                  <span>Payment Methods</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                {paymentMethods.length > 0 ? (
                  <div className="space-y-3">
                    {paymentMethods.map((method) => (
                      <div key={method.id} className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex items-center space-x-3">
                          <CreditCard className="w-5 h-5 text-edu-gray-400" />
                          <div>
                            <p className="font-semibold">
                              {method.type === 'card' 
                                ? `**** ${method.last4}` 
                                : method.email
                              }
                            </p>
                            {method.type === 'card' && (
                              <p className="text-sm text-edu-gray-500">
                                {method.brand} • {method.expiryMonth}/{method.expiryYear}
                              </p>
                            )}
                          </div>
                        </div>
                        {method.isDefault && (
                          <Badge variant="secondary">Default</Badge>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-6">
                    <CreditCard className="w-12 h-12 mx-auto mb-4 text-edu-gray-300" />
                    <p className="text-edu-gray-500 mb-4">No payment methods added</p>
                  </div>
                )}
                
                <Button 
                  variant="outline" 
                  className="w-full mt-4"
                  onClick={() => setShowAddPayment(true)}
                >
                  Add Payment Method
                </Button>
              </CardContent>
            </Card>

            {/* Coupon Code */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Gift className="w-5 h-5" />
                  <span>Apply Coupon</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="coupon">Coupon Code</Label>
                    <Input
                      id="coupon"
                      placeholder="Enter coupon code"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                    />
                  </div>
                  <Button 
                    onClick={handleApplyCoupon}
                    className="w-full"
                    variant="outline"
                  >
                    Apply Coupon
                  </Button>
                  <div className="text-sm text-edu-gray-500">
                    <p>Try these codes:</p>
                    <ul className="mt-1 space-y-1">
                      <li>• STUDENT20 (20% off)</li>
                      <li>• WELCOME10 (10% off)</li>
                      <li>• SAVE15 (15% off)</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}