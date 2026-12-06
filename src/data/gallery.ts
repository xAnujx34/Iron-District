export interface GalleryItem {
  id: string;
  title: string;
  spec: string;
  description: string;
  image: string;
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
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDD1aiPhmSbpauJ2IBFWPJtvsIyCU9v4AwFD5kuee1iOaJCpIhNuNedhND4atDxUdEvBBUZvsypbNPhXYLNH9uQSmhiv7Hlv_u-br4x08A3h67gTczhDJLxg9j_E-YMg-Q8wQOGJFc8it98qPJqNStJKDzOHZt_p5Si9QhhCaTBYAELp7bI4tsM13mcjliewOYIn1VwwOM4lwjrNQ3E7lYTGa7s3-rUjPULN5CvZ4XoFSTU',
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
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrAugBW5ouvjXOpDuLkjWjB8s9TjG6KcN-g5H7_RKV38LOM3qJQ_aoziNYBuBu4MmQTwwnlen2ra0MuS3ml7N3mOKuPBTzv--26R_ayWOFE1nVgVh7lzWgQY1Tp3WlWvT9k5JBFRgJE5z7__8keGNPI_XC_7NPy6YGGS2ubLVLU99QcEIrVXfcjVZJvCsoyQnjN-RJVvkeo9trybItOca0ClAZIBX3AJhA6oVrSmyvJy4K-tXyM',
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
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrC2FCVkzXdyJwyl5wcfAB514nBxOZltnjhedrr0WP8rxPq9RRT2Cq_kUDIysFlaKwqwruQig95DiCkwed0c3wjhu_DIARCwyKrHemUmtVcX_3la7x6v_lCPj5SgyoWTdUKXyt7_hUrVJcEb3dwLr9lgq9EKgcMxHaPcaiH6zDnNckmStEwuDiaFvDuB7MrsunV6rxbL5GO--qmLQZkNHKOIOBL3vyafB2z5UD6cWsrB09cjFkg',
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
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCrwLW7J5OfjB_yA8NrBcdDA6DU9O8DVDyeChNbDgBt1f8Syd8V0TgrB6fqn_DBZWiinWr91N3YTHDDWjt9vH6CNTYJ6Tdgjv1bN-MbKuKbsm06TIlsaGRtZdBaGtx1MSnot8x7qqjR74-hswniGh8UTCE_Ghf816U4b5xH2H3mTzGux7pWjX9rZZFSaD9l0fkfNxXgdQJY0jZMP3vw912tbRmDnhIqduoHxaUSiksw51K6',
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
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrAN9j5v6UzWFX1G6YUXMZNufIqB4Vd4-NzAbuBAAXqo2YAIYJMrZMDf5khi4zxFrRmI7O88GunosyI6Lfjt9GgYYeGPXq7pm75nBRSXfNWl4PHfoHzepuuT2852O20nXaAMhvnxtsD7gGQojVXjTfSgfbjaFSGF8Zz0ei3947zmOhFf1AGmJ-_f7-0OrCxc5yhuLfO55k5EGCUAYl5tCJ95aiBEcj5Lab79FYZ6byX2KQF_mA',
    alt: 'Industrial gym interiors',
    desktopSpanClass: 'md:col-span-4',
    desktopHeightClass: 'h-56 md:h-72',
  },
];
