import { type ResponsiveImageAsset } from '../components/ResilientImage';

export interface TrainerProfile {
  id: string;
  name: string;
  experience: string;
  role: string;
  bio: string;
  specializations: string[];
  image: ResponsiveImageAsset;
  alt: string;
}

export const trainerProfiles: TrainerProfile[] = [
  {
    id: 'vikram-negi',
    name: 'Vikram Negi',
    experience: '8+ Yrs Exp',
    role: 'Strength & Conditioning Specialist',
    bio: 'Focuses on barbell mechanics, hypertrophy blocks, and athletic power development for lifters of all levels.',
    specializations: ['Powerlifting Foundations', 'Hypertrophy Periodization', 'Barbell Biomechanics'],
    image: {
      baseName: 'trainer-vikram',
      widths: [400, 720],
      width: 720,
      height: 964,
    },
    alt: 'Vikram Negi — Strength and Conditioning Coach',
  },
  {
    id: 'ananya-rawat',
    name: 'Ananya Rawat',
    experience: '6+ Yrs Exp',
    role: 'Functional Fitness & HIIT Coach',
    bio: 'Leads high-output turf conditioning, kettlebell flow, and sustainable fat-loss programming.',
    specializations: ['Metabolic Conditioning', 'Kettlebell Complexes', 'Body Recomposition'],
    image: {
      baseName: 'trainer-ananya',
      widths: [400, 720],
      width: 720,
      height: 964,
    },
    alt: 'Ananya Rawat — Functional Fitness and HIIT Coach',
  },
  {
    id: 'kabir-bist',
    name: 'Kabir Bist',
    experience: '7+ Yrs Exp',
    role: 'Mobility & Athletic Performance',
    bio: 'Specializes in joint longevity, posture correction, and endurance prep for mountain athletes.',
    specializations: ['Joint Mobility & Recovery', 'Aerobic Threshold Prep', 'Postural Alignment'],
    image: {
      baseName: 'trainer-kabir',
      widths: [400, 720],
      width: 720,
      height: 964,
    },
    alt: 'Kabir Bist — Mobility and Performance Coach',
  },
];
