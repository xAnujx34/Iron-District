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
  image: string;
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
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrAugBW5ouvjXOpDuLkjWjB8s9TjG6KcN-g5H7_RKV38LOM3qJQ_aoziNYBuBu4MmQTwwnlen2ra0MuS3ml7N3mOKuPBTzv--26R_ayWOFE1nVgVh7lzWgQY1Tp3WlWvT9k5JBFRgJE5z7__8keGNPI_XC_7NPy6YGGS2ubLVLU99QcEIrVXfcjVZJvCsoyQnjN-RJVvkeo9trybItOca0ClAZIBX3AJhA6oVrSmyvJy4K-tXyM',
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
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBmWNPyiUMbPO7gej0d3a4BAG-I15Og7yrviDn5ZNtA0YyNI74YKz5NF42xckJVdT7jQZRUWo0P4ASdc7gvPjtgIhiUqhveFjzuxU7tNSGpI_tvw0VKB2vgmjHX9oOOFXfU5Z6nJIVIi3EKW5vwfmIAMK0o9zklGkgTk7xeOkD86ZFMIocV-1klt_A0vnR1_1yPw3Ed7gm6_AOSBxqSNEZzBqZH3jvYa9AExZK_Vk8LBdtPGwkeleyIcw',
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
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrC2FCVkzXdyJwyl5wcfAB514nBxOZltnjhedrr0WP8rxPq9RRT2Cq_kUDIysFlaKwqwruQig95DiCkwed0c3wjhu_DIARCwyKrHemUmtVcX_3la7x6v_lCPj5SgyoWTdUKXyt7_hUrVJcEb3dwLr9lgq9EKgcMxHaPcaiH6zDnNckmStEwuDiaFvDuB7MrsunV6rxbL5GO--qmLQZkNHKOIOBL3vyafB2z5UD6cWsrB09cjFkg',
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
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDflERe7IGSnvre4RtTaqxsWlvRfQS-lTbY_9Nwor3A4A7gysH0bdkKyrwmCzi2J4zhAq-w3-enHYrzferBThmrzm-PLioXMP6NummV8R_qS6JiDMfxIwuLau4mlPwKswAYo522icabnBb2Jt2jpXyM88K0_1b1bk9UV5ktUB-ZiJyZiZ9cQ9HSe50Cu95EKHL2bXvtEuxjUS31Jtroj3aeRMlgM-YgwK7B17FkNjSe7g',
    alt: 'Coach spotting athlete during dumbbell press',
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
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDGr_AxteCLN_MiZVrMJumQWRh05mUjhnbocmFIgjdcQ-MumnPwcjQblHM7Uua-JgBDbNheAANz92bWfU7B2hQEBlU3_8emOgzlfXyt8BCeL8puDRJZv6XcbYX3MmrW1o2C-PmFJaloCqVsLzy2LEdOzXt6aFOpbYNzyaaTREk_YgROATrG8RkFrdTNMQfVw9vKvV5RI7MJZ4tcbEfvvD1OZJHW2Nti23Nn_mg8ZBeqYng',
    alt: 'Athlete performing battle rope intervals',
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
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCI0GLlakWjD5tEdMXZQIW1GU3jy7qo6mpfkcjwe4zIXmkjLBBFu-6ZAK14TKDnXwxcfUOtbqPm4els64Ia7-Mri2bUFEVSAZkeohGYf0qkLgvJkbW6fJaaR3i1B9hMRQqUfkCfxJj2S5S1uTOw0EHUMWfygYe-HLJdtR5nW1h5HkS52rmkIsB8vy0-tMgA0mLGzzRdOgZYaGVFLjoAbdMqw8za2l-HLhhFlbdu7o4eb15p',
    alt: 'Athlete performing guided mobility work',
  },
];
