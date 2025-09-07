import { useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Elements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import { apiRequest, queryClient } from "@/lib/queryClient";
import Header from "@/components/header";
import Footer from "@/components/footer";
import SubscriptionModal from "@/components/subscription-modal";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check, X, Crown, Star, Gift } from "lucide-react";
import type { SubscriptionPlan, UserSubscription } from "@shared/schema";

if (!import.meta.env.VITE_STRIPE_PUBLIC_KEY) {
  throw new Error('Missing required Stripe key: VITE_STRIPE_PUBLIC_KEY');
}

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY);

interface UserSubscriptionStatus {
  status: string;
  plan?: string;
  subscription?: UserSubscription;
}

export default function Subscribe() {
  const { user, isLoading: authLoading, isAuthenticated } = useAuth();
  const { toast } = useToast();
  const [selectedPlan, setSelectedPlan] = useState<SubscriptionPlan | null>(null);
  const [clientSecret, setClientSecret] = useState("");
  const [showPaymentModal, setShowPaymentModal] = useState(false);

  // Redirect if not authenticated
  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      toast({
        title: "Unauthorized", 
        description: "You need to login to access subscription page. Redirecting...",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
      return;
    }
  }, [isAuthenticated, authLoading, toast]);

  // Subscription plans query
  const { data: plans = [], isLoading: plansLoading, error: plansError } = useQuery<SubscriptionPlan[]>({
    queryKey: ['/api/subscription-plans'],
    retry: false,
  });

  // User subscription status query
  const { data: userSubscription, isLoading: subscriptionLoading, error: subscriptionError } = useQuery<UserSubscriptionStatus>({
    queryKey: ['/api/user/subscription'],
    retry: false,
    enabled: isAuthenticated,
  });

  // Handle unauthorized errors
  useEffect(() => {
    const errors = [plansError, subscriptionError].filter(Boolean);
    errors.forEach(error => {
      if (error && isUnauthorizedError(error as Error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
      }
    });
  }, [plansError, subscriptionError, toast]);

  // Create subscription mutation
  const createSubscriptionMutation = useMutation({
    mutationFn: async (planId: string) => {
      const response = await apiRequest("POST", "/api/create-subscription", { planId });
      return response.json();
    },
    onSuccess: (data) => {
      setClientSecret(data.clientSecret);
      setShowPaymentModal(true);
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "त्रुटि",
        description: "सब्सक्रिप्शन बनाने में समस्या हुई। कृपया पुनः प्रयास करें।",
        variant: "destructive",
      });
    },
  });

  const handleSelectPlan = (plan: SubscriptionPlan) => {
    if (userSubscription?.status === 'active') {
      toast({
        title: "सब्सक्रिप्शन सक्रिय",
        description: "आपका सब्सक्रिप्शन पहले से सक्रिय है।",
        variant: "default",
      });
      return;
    }

    setSelectedPlan(plan);
    createSubscriptionMutation.mutate(plan.id);
  };

  const onPaymentSuccess = () => {
    toast({
      title: "भुगतान सफल",
      description: "आपका सब्सक्रिप्शन सक्रिय हो गया है!",
    });
    queryClient.invalidateQueries({ queryKey: ['/api/user/subscription'] });
    queryClient.invalidateQueries({ queryKey: ['/api/auth/user'] });
    setShowPaymentModal(false);
    setClientSecret("");
    setSelectedPlan(null);
  };

  const onPaymentError = () => {
    setShowPaymentModal(false);
    setClientSecret("");
    setSelectedPlan(null);
  };

  const getPlanIcon = (planName: string) => {
    switch (planName) {
      case 'basic':
        return <Star className="w-5 h-5" />;
      case 'premium':
        return <Crown className="w-5 h-5" />;
      case 'annual':
        return <Gift className="w-5 h-5" />;
      default:
        return <Star className="w-5 h-5" />;
    }
  };

  const getFeaturesList = (planName: string) => {
    const features = {
      basic: [
        "दैनिक ई-पेपर",
        "बेसिक न्यूज एक्सेस",
        "मोबाइल ऐप",
      ],
      premium: [
        "दैनिक ई-पेपर",
        "सभी न्यूज एक्सेस",
        "प्रीमियम कंटेंट",
        "लाइव न्यूज अपडेट",
        "ऑफलाइन रीडिंग",
      ],
      annual: [
        "सभी प्रीमियम फीचर्स",
        "एक्सक्लूसिव कंटेंट",
        "प्राथमिकता सपोर्ट",
        "एडवांस्ड एनालिटिक्स",
        "33% की बचत!",
      ],
    };
    return features[planName as keyof typeof features] || [];
  };

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return null; // Will redirect via useEffect
  }

  return (
    <div className="min-h-screen bg-background font-hindi">
      <Header />

      <main className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4" data-testid="text-subscribe-title">सब्सक्रिप्शन प्लान</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            अपने लिए सबसे अच्छा प्लान चुनें और विशेष समाचार सामग्री का आनंद लें
          </p>
        </div>

        {/* Current Subscription Status */}
        {userSubscription?.status === 'active' && (
          <Card className="border-green-200 bg-green-50 mb-8">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                  <div>
                    <h3 className="font-semibold text-green-800" data-testid="text-active-subscription">
                      सक्रिय सब्सक्रिप्शन
                    </h3>
                    <p className="text-sm text-green-700">
                      आपका {userSubscription.plan || 'प्रीमियम'} प्लान सक्रिय है
                    </p>
                  </div>
                </div>
                <Badge variant="secondary" className="bg-green-100 text-green-800">
                  सक्रिय
                </Badge>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Loading State */}
        {plansLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[...Array(3)].map((_, i) => (
              <Card key={i} className="animate-pulse">
                <CardContent className="p-6">
                  <div className="bg-muted h-6 w-1/2 rounded mb-4"></div>
                  <div className="bg-muted h-8 w-2/3 rounded mb-4"></div>
                  <div className="space-y-2 mb-6">
                    {[...Array(4)].map((_, j) => (
                      <div key={j} className="bg-muted h-4 w-full rounded"></div>
                    ))}
                  </div>
                  <div className="bg-muted h-10 w-full rounded"></div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          /* Subscription Plans */
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {plans.map((plan, index) => {
              const isPopular = plan.name === 'premium';
              const isCurrentPlan = userSubscription?.plan === plan.name;
              
              return (
                <Card 
                  key={plan.id} 
                  className={`relative overflow-hidden ${
                    isPopular ? 'border-2 border-primary' : ''
                  } ${isCurrentPlan ? 'ring-2 ring-green-500' : ''}`}
                >
                  {isPopular && (
                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                      <Badge className="bg-primary text-primary-foreground px-4 py-1">
                        सबसे लोकप्रिय
                      </Badge>
                    </div>
                  )}
                  
                  {isCurrentPlan && (
                    <div className="absolute top-4 right-4">
                      <Badge variant="secondary" className="bg-green-100 text-green-800">
                        वर्तमान प्लान
                      </Badge>
                    </div>
                  )}

                  <CardHeader className="text-center pb-4">
                    <div className="flex items-center justify-center mb-4">
                      {getPlanIcon(plan.name)}
                    </div>
                    <CardTitle className="text-xl" data-testid={`text-plan-name-${plan.id}`}>
                      {plan.displayName}
                    </CardTitle>
                    <div className="text-center">
                      <div className="text-4xl font-bold text-primary mb-1" data-testid={`text-plan-price-${plan.id}`}>
                        ₹{plan.price}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        /{plan.interval === 'month' ? 'महीना' : 'साल'}
                      </div>
                      {plan.name === 'annual' && (
                        <div className="text-sm text-green-600 font-medium mt-1">
                          33% की बचत!
                        </div>
                      )}
                    </div>
                  </CardHeader>

                  <CardContent className="pt-0">
                    <ul className="space-y-3 mb-6">
                      {getFeaturesList(plan.name).map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center text-sm">
                          <Check className="w-4 h-4 text-green-500 mr-3 flex-shrink-0" />
                          <span data-testid={`text-feature-${plan.id}-${featureIndex}`}>
                            {feature}
                          </span>
                        </li>
                      ))}
                      
                      {plan.name === 'basic' && (
                        <li className="flex items-center text-sm text-muted-foreground">
                          <X className="w-4 h-4 text-muted-foreground mr-3 flex-shrink-0" />
                          <span>प्रीमियम कंटेंट</span>
                        </li>
                      )}
                    </ul>

                    <Button
                      onClick={() => handleSelectPlan(plan)}
                      disabled={
                        createSubscriptionMutation.isPending || 
                        isCurrentPlan ||
                        (userSubscription?.status === 'active' && !isCurrentPlan)
                      }
                      className={`w-full ${
                        isPopular 
                          ? 'bg-primary text-primary-foreground hover:bg-primary/90' 
                          : plan.name === 'annual'
                          ? 'bg-accent text-accent-foreground hover:bg-accent/90'
                          : 'bg-secondary text-secondary-foreground hover:bg-secondary/90'
                      }`}
                      data-testid={`button-select-plan-${plan.id}`}
                    >
                      {isCurrentPlan 
                        ? 'वर्तमान प्लान' 
                        : userSubscription?.status === 'active'
                        ? 'अपग्रेड उपलब्ध नहीं'
                        : 'चुनें'
                      }
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}

        {/* Payment Methods */}
        <Card>
          <CardHeader>
            <CardTitle className="text-center" data-testid="text-payment-methods-title">भुगतान विकल्प</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex justify-center space-x-8">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-6 bg-blue-600 rounded flex items-center justify-center text-white text-xs font-bold">
                  VISA
                </div>
                <span className="text-sm text-muted-foreground">वीजा कार्ड</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-6 bg-red-600 rounded flex items-center justify-center text-white text-xs font-bold">
                  MC
                </div>
                <span className="text-sm text-muted-foreground">मास्टरकार्ड</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-6 bg-green-600 rounded flex items-center justify-center text-white text-xs font-bold">
                  UPI
                </div>
                <span className="text-sm text-muted-foreground">UPI</span>
              </div>
            </div>
            <p className="text-center text-sm text-muted-foreground mt-4">
              सुरक्षित भुगतान Stripe द्वारा संचालित
            </p>
          </CardContent>
        </Card>

        {/* Features Comparison */}
        <Card className="mt-12">
          <CardHeader>
            <CardTitle className="text-center" data-testid="text-features-comparison">फीचर्स तुलना</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b">
                    <th className="text-left p-3">फीचर</th>
                    <th className="text-center p-3">बेसिक</th>
                    <th className="text-center p-3">प्रीमियम</th>
                    <th className="text-center p-3">वार्षिक</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b">
                    <td className="p-3">दैनिक ई-पेपर</td>
                    <td className="text-center p-3"><Check className="w-4 h-4 text-green-500 mx-auto" /></td>
                    <td className="text-center p-3"><Check className="w-4 h-4 text-green-500 mx-auto" /></td>
                    <td className="text-center p-3"><Check className="w-4 h-4 text-green-500 mx-auto" /></td>
                  </tr>
                  <tr className="border-b">
                    <td className="p-3">प्रीमियम कंटेंट</td>
                    <td className="text-center p-3"><X className="w-4 h-4 text-muted-foreground mx-auto" /></td>
                    <td className="text-center p-3"><Check className="w-4 h-4 text-green-500 mx-auto" /></td>
                    <td className="text-center p-3"><Check className="w-4 h-4 text-green-500 mx-auto" /></td>
                  </tr>
                  <tr className="border-b">
                    <td className="p-3">लाइव न्यूज अपडेट</td>
                    <td className="text-center p-3"><X className="w-4 h-4 text-muted-foreground mx-auto" /></td>
                    <td className="text-center p-3"><Check className="w-4 h-4 text-green-500 mx-auto" /></td>
                    <td className="text-center p-3"><Check className="w-4 h-4 text-green-500 mx-auto" /></td>
                  </tr>
                  <tr>
                    <td className="p-3">प्राथमिकता सपोर्ट</td>
                    <td className="text-center p-3"><X className="w-4 h-4 text-muted-foreground mx-auto" /></td>
                    <td className="text-center p-3"><X className="w-4 h-4 text-muted-foreground mx-auto" /></td>
                    <td className="text-center p-3"><Check className="w-4 h-4 text-green-500 mx-auto" /></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </main>

      {/* Stripe Payment Modal */}
      {showPaymentModal && clientSecret && selectedPlan && (
        <Elements stripe={stripePromise} options={{ clientSecret }}>
          <SubscriptionModal
            isOpen={showPaymentModal}
            onClose={() => setShowPaymentModal(false)}
            plan={selectedPlan}
            onSuccess={onPaymentSuccess}
            onError={onPaymentError}
          />
        </Elements>
      )}

      <Footer />
    </div>
  );
}
