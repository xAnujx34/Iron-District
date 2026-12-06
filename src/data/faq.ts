export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const faqItems: FaqItem[] = [
  {
    id: 'included',
    question: 'What is included in every membership?',
    answer:
      'All plans include unlimited access to our strength floor, free weights, cardio machines, turf zone, changing rooms, and foundational floor guidance.',
  },
  {
    id: 'hours',
    question: 'What are your opening hours?',
    answer:
      'We are open 7 days a week from 6:00 AM to 10:00 PM, including Sundays.',
  },
  {
    id: 'personal-training',
    question: 'Do you offer personal training?',
    answer:
      'Yes. Dedicated 1-on-1 personal training packages are available as an add-on with any of our certified coaches.',
  },
  {
    id: 'beginners',
    question: 'Is IRON DISTRICT suitable for beginners?',
    answer:
      'Absolutely. Every new member receives an onboarding walkthrough covering machine setup, safe lifting form, and a starter routine.',
  },
  {
    id: 'free-trial',
    question: 'How does the free trial work?',
    answer:
      'Submit your preferred visit date and time in the enquiry section above. Arrive 10 minutes early with clean indoor training shoes and a water bottle.',
  },
  {
    id: 'bring-along',
    question: 'What should I bring for my first session?',
    answer:
      'Bring clean athletic shoes (dedicated indoor trainers preferred), comfortable workout attire, a personal towel, and a refillable water bottle.',
  },
];
