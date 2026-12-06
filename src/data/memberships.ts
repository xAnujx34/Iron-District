export interface MembershipPlan {
  id: 'monthly' | 'quarterly' | 'annual';
  name: string;
  subtitle: string;
  price: string;
  numericPrice: number;
  billingCycle: string;
  recommended?: boolean;
  ctaLabel: string;
  features: string[];
}

export const membershipPlans: MembershipPlan[] = [
  {
    id: 'monthly',
    name: 'Monthly',
    subtitle: 'Flexible month-to-month access',
    price: '₹1,499',
    numericPrice: 1499,
    billingCycle: '/ month',
    ctaLabel: 'Select Monthly',
    features: [
      'Complete gym access',
      'Cardio and strength zones',
      'Basic fitness guidance',
    ],
  },
  {
    id: 'quarterly',
    name: 'Quarterly',
    subtitle: '90-day structured progression',
    price: '₹3,999',
    numericPrice: 3999,
    billingCycle: '/ 3 months',
    recommended: true,
    ctaLabel: 'Start Quarterly',
    features: [
      'All monthly benefits',
      'Fitness assessment',
      'Personalized workout guidance',
    ],
  },
  {
    id: 'annual',
    name: 'Annual',
    subtitle: 'Year-round athletic commitment',
    price: '₹12,999',
    numericPrice: 12999,
    billingCycle: '/ 12 months',
    ctaLabel: 'Select Annual',
    features: [
      'All quarterly benefits',
      'Periodic fitness assessments',
      'Priority trainer consultation',
    ],
  },
];
