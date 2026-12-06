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
  heroImage: string;
  whyFeatureImage: string;
}

export const businessConfig: BusinessConfig = {
  name: 'IRON DISTRICT',
  tagline: 'Built Different',
  city: 'Dehradun, Uttarakhand',
  address: 'Plot 42, Rajpur Road, Jakhan, Dehradun, Uttarakhand 248001 (Placeholder)',
  phone: '+91 98765 00123',
  // Set to digits with country code (e.g. '919876500123') to enable direct WhatsApp handoff,
  // or leave empty ('') to use the copy-only demo confirmation mode.
  whatsappNumber: '917078817866',
  email: 'hello@irondistrict.in',
  openingHours: 'Mon–Sun, 6:00 AM – 10:00 PM',
  mapUrl: 'https://maps.google.com/?q=Rajpur+Road+Jakhan+Dehradun+Uttarakhand',
  socialLinks: {
    instagram: 'https://instagram.com',
    youtube: 'https://youtube.com',
  },
  heroImage:
    'https://lh3.googleusercontent.com/aida/ALJJyrDCcrPzTIaAjRDWL4sH09eeJBI3umrkvt1zyGKR08uUP9-_7wuo2VgKntjJfi7DcgPn4GxSaQeVtWCwwfEOTPXnRZGZ6TB696iOSSSvXHuEnPHrcVn1dX7gSsg2VdIO7o3Y4mia-xFzeVQfB0j-uAtg464t7LNcpVYLo_p1QIuwlPEdKH_Qezg2aV3aipdYLcDuue1bytnGTqFR4rwEYBMl_6fYlQaB9wHtbByjBGNH0UA',
  whyFeatureImage:
    'https://lh3.googleusercontent.com/aida/ALJJyrAN9j5v6UzWFX1G6YUXMZNufIqB4Vd4-NzAbuBAAXqo2YAIYJMrZMDf5khi4zxFrRmI7O88GunosyI6Lfjt9GgYYeGPXq7pm75nBRSXfNWl4PHfoHzepuuT2852O20nXaAMhvnxtsD7gGQojVXjTfSgfbjaFSGF8Zz0ei3947zmOhFf1AGmJ-_f7-0OrCxc5yhuLfO55k5EGCUAYl5tCJ95aiBEcj5Lab79FYZ6byX2KQF_mA',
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
