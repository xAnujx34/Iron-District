export type ScheduleDayGroup = 'all' | 'mwf' | 'tts' | 'sun';

export type ScheduleClassType =
  | 'All'
  | 'Strength Training'
  | 'HIIT'
  | 'Functional Fitness'
  | 'Yoga'
  | 'Mobility';

export interface ClassScheduleItem {
  id: string;
  dayGroup: Exclude<ScheduleDayGroup, 'all'>;
  dayLabel: string;
  time: string;
  title: string;
  classType: Exclude<ScheduleClassType, 'All'>;
  zone: string;
  trainer: string;
}

export const scheduleDayTabs: { id: ScheduleDayGroup; label: string; shortLabel: string }[] = [
  { id: 'all', label: 'All Days', shortLabel: 'All' },
  { id: 'mwf', label: 'Mon / Wed / Fri', shortLabel: 'Mon/Wed/Fri' },
  { id: 'tts', label: 'Tue / Thu / Sat', shortLabel: 'Tue/Thu/Sat' },
  { id: 'sun', label: 'Sunday', shortLabel: 'Sunday' },
];

export const scheduleClassTypes: ScheduleClassType[] = [
  'All',
  'Strength Training',
  'HIIT',
  'Functional Fitness',
  'Yoga',
  'Mobility',
];

export const classSchedule: ClassScheduleItem[] = [
  {
    id: 'mwf-1',
    dayGroup: 'mwf',
    dayLabel: 'Mon / Wed / Fri',
    time: '6:30 AM – 7:30 AM',
    title: 'Barbell Foundations',
    classType: 'Strength Training',
    zone: 'Strength Bay',
    trainer: 'Vikram Negi',
  },
  {
    id: 'mwf-2',
    dayGroup: 'mwf',
    dayLabel: 'Mon / Wed / Fri',
    time: '8:00 AM – 8:45 AM',
    title: 'Metabolic HIIT',
    classType: 'HIIT',
    zone: 'Turf Zone',
    trainer: 'Ananya Rawat',
  },
  {
    id: 'mwf-3',
    dayGroup: 'mwf',
    dayLabel: 'Mon / Wed / Fri',
    time: '6:00 PM – 7:00 PM',
    title: 'Functional Conditioning',
    classType: 'Functional Fitness',
    zone: 'Turf Zone',
    trainer: 'Ananya Rawat',
  },
  {
    id: 'mwf-4',
    dayGroup: 'mwf',
    dayLabel: 'Mon / Wed / Fri',
    time: '7:30 PM – 8:30 PM',
    title: 'Evening Hypertrophy',
    classType: 'Strength Training',
    zone: 'Strength Bay',
    trainer: 'Vikram Negi',
  },
  {
    id: 'tts-1',
    dayGroup: 'tts',
    dayLabel: 'Tue / Thu / Sat',
    time: '6:30 AM – 7:30 AM',
    title: 'Engine & Endurance HIIT',
    classType: 'HIIT',
    zone: 'Cardio Bay',
    trainer: 'Kabir Bist',
  },
  {
    id: 'tts-2',
    dayGroup: 'tts',
    dayLabel: 'Tue / Thu / Sat',
    time: '5:30 PM – 6:30 PM',
    title: 'Kettlebell & Core',
    classType: 'Functional Fitness',
    zone: 'Turf Zone',
    trainer: 'Ananya Rawat',
  },
  {
    id: 'tts-3',
    dayGroup: 'tts',
    dayLabel: 'Tue / Thu / Sat',
    time: '7:00 PM – 8:00 PM',
    title: 'Mobility & Recovery Flow',
    classType: 'Mobility',
    zone: 'Mobility Studio',
    trainer: 'Kabir Bist',
  },
  {
    id: 'sun-1',
    dayGroup: 'sun',
    dayLabel: 'Sunday',
    time: '8:00 AM – 9:00 AM',
    title: 'Sunday Yoga & Joint Reset',
    classType: 'Yoga',
    zone: 'Mobility Studio',
    trainer: 'Kabir Bist',
  },
  {
    id: 'sun-2',
    dayGroup: 'sun',
    dayLabel: 'Sunday',
    time: '9:30 AM – 10:30 AM',
    title: 'Open Lifting Session',
    classType: 'Strength Training',
    zone: 'Full Floor',
    trainer: 'Vikram Negi',
  },
];
