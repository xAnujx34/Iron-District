import { type ResponsiveImageAsset } from '../components/ResilientImage';

export interface GalleryItem {
  id: string;
  title: string;
  spec: string;
  description: string;
  image: ResponsiveImageAsset;
  sizes: string;
  alt: string;
  desktopSpanClass: string;
  desktopHeightClass: string;
}

export const facilityGallery: GalleryItem[] = [
  {
    id: 'free-weights',
    title: 'Free Weights Bay',
    spec: '2.5kg – 50kg Dumbbells',
    description:
      'Custom urethane-coated dumbbells, heavy-duty adjustable benches, and dedicated deadlift platforms.',
    image: {
      baseName: 'gallery-free-weights',
      widths: [480, 960],
      width: 960,
      height: 540,
    },
    sizes: '(max-width: 767px) calc(100vw - 40px), 66vw',
    alt: 'Free weights zone with dumbbells and benches',
    desktopSpanClass: 'md:col-span-8',
    desktopHeightClass: 'h-60 md:h-80',
  },
  {
    id: 'strength-equipment',
    title: 'Strength Equipment',
    spec: 'Power Racks',
    description:
      'Competition squat stands, calibrated steel weight plates, and plate-loaded biomechanics stations.',
    image: {
      baseName: 'prog-strength',
      widths: [400, 800],
      width: 800,
      height: 597,
    },
    sizes: '(max-width: 767px) calc(100vw - 40px), 33vw',
    alt: 'Strength equipment and power racks',
    desktopSpanClass: 'md:col-span-4',
    desktopHeightClass: 'h-60 md:h-80',
  },
  {
    id: 'cardio-area',
    title: 'Cardio Area',
    spec: 'Rowers & Bikes',
    description:
      'Dedicated metabolic conditioning bay equipped with air bikes, Concept2 rowers, and non-motorized treadmills.',
    image: {
      baseName: 'prog-cardio',
      widths: [400, 800],
      width: 800,
      height: 600,
    },
    sizes: '(max-width: 767px) calc(100vw - 40px), 33vw',
    alt: 'Cardio conditioning area',
    desktopSpanClass: 'md:col-span-4',
    desktopHeightClass: 'h-56 md:h-72',
  },
  {
    id: 'functional-zone',
    title: 'Functional Training Zone',
    spec: 'Sprint Turf',
    description:
      '20-metre indoor sprint turf lane built for weighted sled drives, carries, kettlebells, and agility drills.',
    image: {
      baseName: 'prog-functional',
      widths: [400, 800],
      width: 800,
      height: 597,
    },
    sizes: '(max-width: 767px) calc(100vw - 40px), 33vw',
    alt: 'Functional training turf zone',
    desktopSpanClass: 'md:col-span-4',
    desktopHeightClass: 'h-56 md:h-72',
  },
  {
    id: 'gym-interiors',
    title: 'Gym Interiors',
    spec: '5,000+ Sq. Ft.',
    description:
      'High-ceiling industrial floor layout engineered with natural airflow, acoustic rubber flooring, and clean sightlines.',
    image: {
      baseName: 'hero',
      widths: [640, 1024, 1376],
      width: 1376,
      height: 768,
    },
    sizes: '(max-width: 767px) calc(100vw - 40px), 33vw',
    alt: 'Industrial gym interiors',
    desktopSpanClass: 'md:col-span-4',
    desktopHeightClass: 'h-56 md:h-72',
  },
];
