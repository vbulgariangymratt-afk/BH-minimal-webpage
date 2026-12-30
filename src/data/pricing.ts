export interface PricingPlan {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  currency: string;
  period: string;
  description: string;
  features: string[];
  ctaLabel: string;
  securityNote: string;
  purchaseNote: string;
  dealNotes: string[];
}

export const PRICING_PLAN: PricingPlan = {
  id: '30_days_access',
  name: 'Backbone Access',
  subtitle: '30-day full access',
  price: 500,
  currency: 'MXN',
  period: '/ 30 days',
  description: 'Complete & unlimited access to Backbone for 30 days, including any and all future updates I release to help our brains (cuz I use it as well).',
  features: [
    'No automatic renewal cuz ew nobody likes those',
    'Unlimited devices',
    'Unlimited everything basically',
  ],
  ctaLabel: 'Become a boner',
  securityNote: 'Processed securely via Stripe',
  purchaseNote: 'Log in with the same email u bought this with, otherwise it wont unlock',
  dealNotes: [
    'no automatic renewal cuz ew nobody likes those',
    'full refund within 14 days, no questions',
    'pay, download, log in with the same email. Thats it',
  ],
};
