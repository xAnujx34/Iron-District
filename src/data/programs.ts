import { type ResponsiveImageAsset } from '../components/ResilientImage';

export type FitnessGoalOption =
  | 'Weight Loss'
  | 'Muscle Building'
  | 'General Fitness'
  | 'Strength Training'
  | 'Flexibility and Mobility';

export interface TrainingProgram {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  fitnessLevel: string;
  sessionDuration: string;
  zone: string;
  focusAreas: string[];
  recommendedGoal: FitnessGoalOption;
  image: ResponsiveImageAsset;
  alt: string;
}

export const trainingPrograms: TrainingProgram[] = [
  {
    id: 'strength-training',
    title: 'Strength Training',
    shortDescription:
      'Barbell fundamentals, progressive overload blocks, and calibrated plates for raw force production.',
    fullDescription:
      'Structured barbell and compound lifting blocks built around squat, bench, deadlift, and overhead progressions. Ideal for building dense muscle mass, bone density, and measurable strength numbers week over week.',
    fitnessLevel: 'All Levels',
    sessionDuration: '60 min',
    zone: 'Strength Bay',
    focusAreas: [
      'Competition power racks & calibrated steel plates',
      'Periodized 8-week progressive overload cycles',
      'Technical cueing on compound barbell lifts',
    ],
    recommendedGoal: 'Strength Training',
    image: {
      baseName: 'prog-strength',
      widths: [400, 800],
      width: 800,
      height: 597,
    },
    alt: 'Athlete lifting heavy barbell in power rack',
  },
  {
    id: 'functional-fitness',
    title: 'Functional Fitness',
    shortDescription:
      'Sled drives, kettlebell complexes, and multi-planar movement built for real-world athleticism.',
    fullDescription:
      'Dynamic full-body sessions combining heavy sled pushes, loaded carries, kettlebell ballistics, and rotational core stability to improve everyday power, coordination, and work capacity.',
    fitnessLevel: 'Beginner to Advanced',
    sessionDuration: '50 min',
    zone: 'Turf Zone',
    focusAreas: [
      'Prowler sled pushes, drags, and farmer carries',
      'Kettlebell clean, press, and swing mechanics',
      'Explosive hip drive and core bracing',
    ],
    recommendedGoal: 'General Fitness',
    image: {
      baseName: 'prog-functional',
      widths: [400, 800],
      width: 800,
      height: 597,
    },
    alt: 'Athlete pushing weighted sled on indoor turf',
  },
  {
    id: 'cardio-endurance',
    title: 'Cardio & Endurance',
    shortDescription:
      'Zone-2 aerobic base building and threshold intervals on rowers, assault bikes, and curved treadmills.',
    fullDescription:
      'Engineered cardiovascular conditioning mixing steady-state Zone-2 aerobic blocks with structured lactate-threshold intervals to raise VO2 max and accelerate between-set recovery.',
    fitnessLevel: 'All Levels',
    sessionDuration: '45 min',
    zone: 'Cardio Bay',
    focusAreas: [
      'Concept2 rowers, air bikes, and curved treadmills',
      'Heart-rate zone pacing and respiratory efficiency',
      'Low-impact joint-friendly endurance progressions',
    ],
    recommendedGoal: 'Weight Loss',
    image: {
      baseName: 'prog-cardio',
      widths: [400, 800],
      width: 800,
      height: 600,
    },
    alt: 'Conditioning bay with rowers and air bikes',
  },
  {
    id: 'personal-training',
    title: 'Personal Training',
    shortDescription:
      'One-on-one coaching, biomechanics feedback, and custom periodization tailored to your schedule.',
    fullDescription:
      'Dedicated 1-on-1 coaching designed around your injury history, movement assessment, and performance timeline. Includes weekly check-ins, exercise technique refinement, and habit accountability.',
    fitnessLevel: 'Tailored 1-on-1',
    sessionDuration: '60 min',
    zone: 'Full Floor',
    focusAreas: [
      'Comprehensive baseline movement & strength screen',
      'Custom training split adapted to your weekly schedule',
      'Direct biomechanics feedback on every working set',
    ],
    recommendedGoal: 'Muscle Building',
    image: {
      baseName: 'prog-pt',
      widths: [400, 800],
      width: 800,
      height: 600,
    },
    alt: 'Strength coaching rack for one-on-one personal training',
  },
  {
    id: 'hiit',
    title: 'HIIT',
    shortDescription:
      'High-output 45-minute conditioning circuits engineered to spike work capacity and burn fat.',
    fullDescription:
      'Fast-paced interval blocks alternating maximal effort work intervals with controlled active recovery. Built with battle ropes, ergs, box jumps, and kettlebells for maximum metabolic output.',
    fitnessLevel: 'Intermediate to Advanced',
    sessionDuration: '45 min',
    zone: 'Turf Zone',
    focusAreas: [
      'Work-to-rest intervals calibrated for peak output',
      'Battle ropes, plyo boxes, and ski/row sprints',
      'Scalable load options for high intensity without sloppy form',
    ],
    recommendedGoal: 'Weight Loss',
    image: {
      baseName: 'prog-hiit',
      widths: [400, 800],
      width: 800,
      height: 600,
    },
    alt: 'Kettlebells, weighted sled, and battle ropes for HIIT intervals',
  },
  {
    id: 'yoga-mobility',
    title: 'Yoga & Mobility',
    shortDescription:
      'Joint decompression, end-range stability, and breathwork to keep heavy lifters moving pain-free.',
    fullDescription:
      'Targeted mobility and restorative yoga sessions focused on thoracic rotation, hip capsule range of motion, ankle dorsiflexion, and parasympathetic down-regulation after heavy training days.',
    fitnessLevel: 'All Levels',
    sessionDuration: '50 min',
    zone: 'Mobility Studio',
    focusAreas: [
      'Controlled articular rotations for shoulders and hips',
      'Deep squat and overhead mobility prep for lifters',
      'Guided nasal breathwork and nervous system recovery',
    ],
    recommendedGoal: 'Flexibility and Mobility',
    image: {
      baseName: 'prog-yoga',
      widths: [400, 800],
      width: 800,
      height: 600,
    },
    alt: 'Open industrial training floor for guided mobility work',
  },
];
