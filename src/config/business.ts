import { type ResponsiveImageAsset } from '../components/ResilientImage';

export interface BusinessConfig {
  name: string;
  tagline: string;
  city: string;
  address: string;
  phone: string;
  whatsappNumber: string;
  email: string;
  openingHours: string;
  mapUrl: string;
  socialLinks: {
    instagram: string;
    youtube: string;
  };
  heroImage: ResponsiveImageAsset;
  whyFeatureImage: ResponsiveImageAsset;
}

export const businessConfig: BusinessConfig = {
  name: 'IRON DISTRICT',
  tagline: 'Built Different',
  city: 'Dehradun, Uttarakhand',
  address: 'Plot 42, Rajpur Road, Jakhan, Dehradun, Uttarakhand 248001 (Placeholder)',
  phone: '+91 98765 00123',
  // Set to digits with country code (e.g. '917078817866') to enable direct WhatsApp handoff,
  // or leave empty ('') to use the copy-only demo confirmation mode.
  whatsappNumber: '917078817866',
  email: 'hello@irondistrict.in',
  openingHours: 'Mon–Sun, 6:00 AM – 10:00 PM',
  mapUrl: 'https://maps.google.com/?q=Rajpur+Road+Jakhan+Dehradun+Uttarakhand',
  socialLinks: {
    instagram: 'https://instagram.com',
    youtube: 'https://youtube.com',
  },
  heroImage: {
    baseName: 'hero',
    widths: [640, 1024, 1376],
    width: 1376,
    height: 768,
  },
  whyFeatureImage: {
    baseName: 'why-feature',
    widths: [480, 800],
    width: 800,
    height: 853,
  },
};

export interface GymHighlight {
  id: string;
  targetValue?: number;
  suffix: string;
  staticDisplay?: string;
  label: string;
  sublabel: string;
  accent?: boolean;
}

export const gymHighlights: GymHighlight[] = [
  {
    id: 'space',
    targetValue: 5000,
    suffix: '+ SQ. FT.',
    label: 'Training Space',
    sublabel: '5,000+ SQ. FT.',
    accent: true,
  },
  {
    id: 'machines',
    targetValue: 50,
    suffix: '+',
    label: 'Training Machines',
    sublabel: '50+',
  },
  {
    id: 'trainers',
    targetValue: 6,
    suffix: '',
    label: 'Expert Trainers',
    sublabel: '6',
  },
  {
    id: 'hours',
    targetValue: 7,
    suffix: ' DAYS A WEEK',
    label: '6:00 AM – 10:00 PM',
    sublabel: '7 DAYS A WEEK',
  },
];
