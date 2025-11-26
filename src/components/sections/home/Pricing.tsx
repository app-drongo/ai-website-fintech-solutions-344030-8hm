'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Check, ArrowRight } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';
import { useState } from 'react';

const DEFAULT_PRICING = {
  title: 'Choose Your Growth Plan',
  subtitle: 'Flexible pricing designed to scale with your business needs',
  billingToggle: {
    monthly: 'Monthly',
    annual: 'Annual',
    annualSavings: 'Save 20%',
  },
  plans: [
    {
      name: 'Starter',
      description: 'Perfect for small businesses getting started',
      monthlyPrice: 49,
      annualPrice: 39,
      currency: '$',
      period: 'month',
      features: [
        'Up to 1,000 transactions',
        'Basic analytics dashboard',
        'Email support',
        'Standard API access',
      ],
      ctaText: 'Start Free Trial',
      ctaHref: '/signup/starter',
      popular: false,
    },
    {
      name: 'Professional',
      description: 'Ideal for growing companies with advanced needs',
      monthlyPrice: 149,
      annualPrice: 119,
      currency: '$',
      period: 'month',
      features: [
        'Up to 10,000 transactions',
        'Advanced analytics & reporting',
        'Priority support',
        'Full API access',
        'Custom integrations',
        'Multi-user accounts',
      ],
      ctaText: 'Get Started',
      ctaHref: '/signup/professional',
      popular: true,
    },
    {
      name: 'Enterprise',
      description: 'Custom solutions for large-scale operations',
      monthlyPrice: 499,
      annualPrice: 399,
      currency: '$',
      period: 'month',
      features: [
        'Unlimited transactions',
        'Custom analytics suite',
        'Dedicated account manager',
        'White-label solutions',
        'Advanced security features',
        'SLA guarantee',
      ],
      ctaText: 'Contact Sales',
      ctaHref: '/contact/enterprise',
      popular: false,
    },
  ],
} as const;

type PricingProps = Partial<typeof DEFAULT_PRICING>;

export default function Pricing(props: PricingProps) {
  const config = { ...DEFAULT_PRICING, ...props };
  const navigate = useSmartNavigation();
  const [isAnnual, setIsAnnual] = useState(false);

  const handlePlanSelect = (href: string) => {
    navigate(href);
  };

  const toggleBilling = () => {
    setIsAnnual(!isAnnual);
  };

  return (
    <section id="pricing" className="bg-background text-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>

          {/* Billing Toggle */}
          <div className="flex items-center justify-center gap-4 mb-8">
            <span
              className={`text-sm ${!isAnnual ? 'text-foreground font-medium' : 'text-muted-foreground'}`}
            >
              <span data-editable="billingToggle.monthly">{config.billingToggle.monthly}</span>
            </span>
            <button
              onClick={toggleBilling}
              className="relative inline-flex h-6 w-11 items-center rounded-full bg-muted transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
              role="switch"
              aria-checked={isAnnual}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-primary transition-transform ${
                  isAnnual ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
            <div className="flex items-center gap-2">
              <span
                className={`text-sm ${isAnnual ? 'text-foreground font-medium' : 'text-muted-foreground'}`}
              >
                <span data-editable="billingToggle.annual">{config.billingToggle.annual}</span>
              </span>
              <Badge variant="secondary" className="text-xs">
                <span data-editable="billingToggle.annualSavings">
                  {config.billingToggle.annualSavings}
                </span>
              </Badge>
            </div>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid gap-8 lg:grid-cols-3 max-w-7xl mx-auto">
          {config.plans.map((plan, idx) => (
            <Card
              key={idx}
              className={`relative ${
                plan.popular ? 'border-primary shadow-lg scale-105' : 'border-border'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-primary text-primary-foreground">Most Popular</Badge>
                </div>
              )}

              <CardHeader className="text-center pb-8">
                <h3 className="text-xl font-semibold mb-2">
                  <span data-editable={`plans[${idx}].name`}>{plan.name}</span>
                </h3>
                <p className="text-muted-foreground text-sm mb-4">
                  <span data-editable={`plans[${idx}].description`}>{plan.description}</span>
                </p>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-3xl font-bold">
                    <span data-editable={`plans[${idx}].currency`}>{plan.currency}</span>
                    <span
                      data-editable={`plans[${idx}].${isAnnual ? 'annualPrice' : 'monthlyPrice'}`}
                    >
                      {isAnnual ? plan.annualPrice : plan.monthlyPrice}
                    </span>
                  </span>
                  <span className="text-muted-foreground">
                    /<span data-editable={`plans[${idx}].period`}>{plan.period}</span>
                  </span>
                </div>
              </CardHeader>

              <CardContent className="pt-0">
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, featureIdx) => (
                    <li key={featureIdx} className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm">
                        <span data-editable={`plans[${idx}].features[${featureIdx}]`}>
                          {feature}
                        </span>
                      </span>
                    </li>
                  ))}
                </ul>

                <Button
                  onClick={() => handlePlanSelect(plan.ctaHref)}
                  data-editable-href={`plans[${idx}].ctaHref`}
                  data-href={plan.ctaHref}
                  className={`w-full ${
                    plan.popular
                      ? 'bg-primary text-primary-foreground hover:bg-primary/90'
                      : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                  }`}
                >
                  <span data-editable={`plans[${idx}].ctaText`}>{plan.ctaText}</span>
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-muted-foreground">
            Need a custom solution?
            <Button
              variant="link"
              className="p-0 ml-1 h-auto text-primary hover:text-primary/80"
              onClick={() => navigate('/contact')}
              data-editable-href="contactHref"
              data-href="/contact"
            >
              Contact our sales team
            </Button>
          </p>
        </div>
      </div>
    </section>
  );
}
