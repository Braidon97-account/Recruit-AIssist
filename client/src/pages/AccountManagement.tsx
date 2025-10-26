import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, Building2, User, CreditCard, Calendar } from "lucide-react";

type SubscriptionTier = "individual" | "enterprise";

interface SubscriptionPlan {
  tier: SubscriptionTier;
  name: string;
  price: string;
  billingCycle: string;
  features: string[];
  icon: typeof User;
}

const SUBSCRIPTION_PLANS: SubscriptionPlan[] = [
  {
    tier: "individual",
    name: "Individual",
    price: "$29",
    billingCycle: "per month",
    icon: User,
    features: [
      "Analyze up to 50 CVs per month",
      "AI-powered competency scoring",
      "Skills matrix generation",
      "Bold claims verification",
      "CV quality assessment",
      "Email support",
      "Job specification matching",
    ],
  },
  {
    tier: "enterprise",
    name: "Enterprise",
    price: "$99",
    billingCycle: "per month",
    icon: Building2,
    features: [
      "Unlimited CV analysis",
      "Priority AI processing",
      "Team collaboration tools",
      "Dedicated account manager",
      "24/7 priority support",
    ],
  },
];

export default function AccountManagement() {
  const [currentTier, setCurrentTier] = useState<SubscriptionTier>("individual");
  const [showCancelDialog, setShowCancelDialog] = useState(false);

  const currentPlan = SUBSCRIPTION_PLANS.find(plan => plan.tier === currentTier);

  const handleUpgrade = (tier: SubscriptionTier) => {
    console.log("Upgrading to:", tier);
    setCurrentTier(tier);
  };

  const handleCancelSubscription = () => {
    console.log("Cancelling subscription");
    setShowCancelDialog(false);
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Account Management</h1>
        <p className="text-lg text-muted-foreground">
          Manage your subscription and billing preferences
        </p>
      </div>

      {/* Current Plan Summary */}
      <Card className="p-6 mb-8">
        <div className="flex items-start justify-between mb-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <h2 className="text-xl font-semibold">Current Plan</h2>
              <Badge variant="default" className="text-xs">Active</Badge>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground mb-1">
              {currentPlan?.icon && <currentPlan.icon className="h-4 w-4" />}
              <span className="text-lg font-medium text-foreground">{currentPlan?.name}</span>
            </div>
            <p className="text-sm text-muted-foreground">
              {currentPlan?.price} {currentPlan?.billingCycle}
            </p>
          </div>
          <Button
            variant="destructive"
            onClick={() => setShowCancelDialog(true)}
            data-testid="button-cancel-subscription"
          >
            Cancel Subscription
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6 pt-6 border-t">
          <div className="flex items-start gap-3">
            <CreditCard className="h-5 w-5 text-muted-foreground mt-0.5" />
            <div>
              <p className="text-sm font-medium">Payment Method</p>
              <p className="text-sm text-muted-foreground">•••• •••• •••• 4242</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Calendar className="h-5 w-5 text-muted-foreground mt-0.5" />
            <div>
              <p className="text-sm font-medium">Next Billing Date</p>
              <p className="text-sm text-muted-foreground">December 15, 2025</p>
            </div>
          </div>
        </div>
      </Card>

      {/* Cancel Confirmation Dialog */}
      {showCancelDialog && (
        <Card className="p-6 mb-8 border-destructive">
          <h3 className="text-lg font-semibold mb-2">Cancel Subscription?</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Your subscription will remain active until the end of your current billing period. You'll lose access to all premium features after that.
          </p>
          <div className="flex gap-3">
            <Button
              variant="destructive"
              onClick={handleCancelSubscription}
              data-testid="button-confirm-cancel"
            >
              Confirm Cancellation
            </Button>
            <Button
              variant="outline"
              onClick={() => setShowCancelDialog(false)}
              data-testid="button-keep-subscription"
            >
              Keep Subscription
            </Button>
          </div>
        </Card>
      )}

      {/* Available Plans */}
      <div className="mb-6">
        <h2 className="text-2xl font-semibold mb-2">Available Plans</h2>
        <p className="text-muted-foreground">
          Choose the plan that best fits your recruiting needs
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {SUBSCRIPTION_PLANS.map((plan) => {
          const isCurrent = plan.tier === currentTier;
          const PlanIcon = plan.icon;

          return (
            <Card
              key={plan.tier}
              className={`p-6 ${isCurrent ? 'border-primary border-2' : ''}`}
            >
              {isCurrent && (
                <Badge variant="default" className="mb-4">
                  Current Plan
                </Badge>
              )}
              
              <div className="flex items-center gap-3 mb-4">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <PlanIcon className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold">{plan.name}</h3>
                  <div className="flex items-baseline gap-1">
                    <span className="text-2xl font-bold">{plan.price}</span>
                    <span className="text-sm text-muted-foreground">{plan.billingCycle}</span>
                  </div>
                </div>
              </div>

              <ul className="space-y-3 mb-6">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              {isCurrent ? (
                <Button
                  variant="outline"
                  className="w-full"
                  disabled
                  data-testid={`button-current-${plan.tier}`}
                >
                  Current Plan
                </Button>
              ) : currentTier === "individual" && plan.tier === "enterprise" ? (
                <Button
                  className="w-full"
                  onClick={() => handleUpgrade(plan.tier)}
                  data-testid={`button-upgrade-${plan.tier}`}
                >
                  Upgrade to {plan.name}
                </Button>
              ) : (
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => handleUpgrade(plan.tier)}
                  data-testid={`button-downgrade-${plan.tier}`}
                >
                  Switch to {plan.name}
                </Button>
              )}
            </Card>
          );
        })}
      </div>
    </div>
  );
}
