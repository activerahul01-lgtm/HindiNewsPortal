import { useState } from "react";
import { useStripe, useElements, PaymentElement } from '@stripe/react-stripe-js';
import { useToast } from "@/hooks/use-toast";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Loader2, CreditCard, Shield } from "lucide-react";
import type { SubscriptionPlan } from "@shared/schema";

interface SubscriptionModalProps {
  isOpen: boolean;
  onClose: () => void;
  plan: SubscriptionPlan;
  onSuccess: () => void;
  onError: () => void;
}

export default function SubscriptionModal({ 
  isOpen, 
  onClose, 
  plan, 
  onSuccess, 
  onError 
}: SubscriptionModalProps) {
  const stripe = useStripe();
  const elements = useElements();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [paymentError, setPaymentError] = useState<string>("");

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    if (!stripe || !elements) {
      return;
    }

    setIsLoading(true);
    setPaymentError("");

    try {
      const { error } = await stripe.confirmPayment({
        elements,
        confirmParams: {
          return_url: `${window.location.origin}/subscribe?success=true`,
        },
        redirect: 'if_required',
      });

      if (error) {
        setPaymentError(error.message || "Payment failed");
        toast({
          title: "भुगतान असफल",
          description: error.message || "भुगतान करने में समस्या हुई। कृपया पुनः प्रयास करें।",
          variant: "destructive",
        });
        onError();
      } else {
        toast({
          title: "भुगतान सफल",
          description: "आपका सब्सक्रिप्शन सक्रिय हो गया है!",
        });
        onSuccess();
      }
    } catch (err) {
      setPaymentError("An unexpected error occurred");
      toast({
        title: "त्रुटि",
        description: "एक अनपेक्षित त्रुटि हुई। कृपया पुनः प्रयास करें।",
        variant: "destructive",
      });
      onError();
    } finally {
      setIsLoading(false);
    }
  };

  const getPlanIcon = (planName: string) => {
    switch (planName) {
      case 'basic':
        return '⭐';
      case 'premium':
        return '👑';
      case 'annual':
        return '🎁';
      default:
        return '⭐';
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md mx-4 font-hindi" data-testid="modal-subscription-payment">
        <DialogHeader>
          <DialogTitle className="text-center" data-testid="text-payment-modal-title">
            सब्सक्रिप्शन भुगतान
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Plan Summary */}
          <Card className="border-primary/20">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <span className="text-2xl">{getPlanIcon(plan.name)}</span>
                  <div>
                    <h3 className="font-bold" data-testid={`text-selected-plan-${plan.id}`}>
                      {plan.displayName}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {plan.interval === 'month' ? 'मासिक' : 'वार्षिक'} सब्सक्रिप्शन
                    </p>
                  </div>
                </div>
                {plan.name === 'premium' && (
                  <Badge className="bg-primary text-primary-foreground">
                    लोकप्रिय
                  </Badge>
                )}
              </div>
              
              <div className="flex items-center justify-between text-lg font-bold">
                <span>कुल राशि:</span>
                <span className="text-primary" data-testid={`text-plan-total-${plan.id}`}>
                  ₹{plan.price}
                  <span className="text-sm font-normal text-muted-foreground">
                    /{plan.interval === 'month' ? 'महीना' : 'साल'}
                  </span>
                </span>
              </div>
              
              {plan.name === 'annual' && (
                <p className="text-sm text-green-600 font-medium mt-2">
                  33% की बचत शामिल!
                </p>
              )}
            </CardContent>
          </Card>

          {/* Payment Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="border rounded-lg p-4 bg-muted/50">
              <div className="flex items-center space-x-2 mb-3">
                <CreditCard className="w-4 h-4" />
                <span className="font-medium">भुगतान विवरण</span>
              </div>
              <PaymentElement 
                options={{
                  layout: 'tabs'
                }}
              />
            </div>

            {paymentError && (
              <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-3" data-testid="text-payment-error">
                <p className="text-destructive text-sm">{paymentError}</p>
              </div>
            )}

            <div className="flex space-x-3">
              <Button
                type="button"
                variant="outline"
                onClick={onClose}
                disabled={isLoading}
                className="flex-1"
                data-testid="button-cancel-payment"
              >
                रद्द करें
              </Button>
              <Button
                type="submit"
                disabled={!stripe || isLoading}
                className="flex-1"
                data-testid="button-confirm-payment"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    प्रोसेसिंग...
                  </>
                ) : (
                  <>
                    <CreditCard className="w-4 h-4 mr-2" />
                    ₹{plan.price} का भुगतान करें
                  </>
                )}
              </Button>
            </div>
          </form>

          {/* Security Notice */}
          <div className="flex items-center justify-center space-x-2 text-xs text-muted-foreground">
            <Shield className="w-4 h-4" />
            <span>सुरक्षित भुगतान Stripe द्वारा संचालित</span>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
