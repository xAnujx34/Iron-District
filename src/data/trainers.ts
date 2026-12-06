export interface TrainerProfile {
  id: string;
  name: string;
  experience: string;
  role: string;
  bio: string;
  specializations: string[];
  image: string;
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
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrAwIAgXYWRo2T-8MawUD8u2oOpZjiKuBcB58YutFOgc_-dHB5H5rsJrEZz1sjn5Nwwf-qNPN6-OJxowNvbrDNIqBh0qLxD1ljHGbqCKPSPa9q52izRDysGPlXhyPFyaFBycQNytpmvxzVZUVtejy98l5za3MzdlUSSdz4OVeuCRTA0_fhuu6D68fcfHTXueMlLW61p-3NR7McJimhx8ye0NY33ts7Ys7i3WdKN6bjbJSUSs',
    alt: 'Vikram Negi — Strength and Conditioning Coach',
  },
  {
    id: 'ananya-rawat',
    name: 'Ananya Rawat',
    experience: '6+ Yrs Exp',
    role: 'Functional Fitness & HIIT Coach',
    bio: 'Leads high-output turf conditioning, kettlebell flow, and sustainable fat-loss programming.',
    specializations: ['Metabolic Conditioning', 'Kettlebell Complexes', 'Body Recomposition'],
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDZPKFH_RcLnV_dZaC23YzVZpISNpjFvaakTmFXNTr9KwNF_TziR46YmF67CCsT0HjTokmoksQ1uQZdxKk5MtitUrvXwYzarglRb3vudFVNFtjihT5qwhUfzwp-AsKUhhoNPbcKVPuOLlroXBMPZ82yu19jO7DevrLbpoBdcCSS90T9ijeftR8JVlrJ4A5-6myJ2QDr9dRqsi8VNnSU0Wyf7FfE4f4DZG8q3JlcPlvwelk',
    alt: 'Ananya Rawat — Functional Fitness and HIIT Coach',
  },
  {
    id: 'kabir-bist',
    name: 'Kabir Bist',
    experience: '7+ Yrs Exp',
    role: 'Mobility & Athletic Performance',
    bio: 'Specializes in joint longevity, posture correction, and endurance prep for mountain athletes.',
    specializations: ['Joint Mobility & Recovery', 'Aerobic Threshold Prep', 'Postural Alignment'],
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBr79Onw4l-ngxKtDpeDxJhEnvovswh9NWniGDOpcGjOkDd9DCXb5Pwb1HKslf-VyLSbttaA-xZfHlYAVHTzHDIQu4eBJxvqviiptnADIId9mhEY3bqS3LNU7Mwf60ZRqxdIQ71iS_JwqNObCWxx7UzZqBl23yEKaAhCtw8Nqc-GfA-gWNxTx4I7e9Q5nqx6LQxeUMZlXpOwfr4KDX-ebDdo8giYPO1BFXCebAbcixS1tY',
    alt: 'Kabir Bist — Mobility and Performance Coach',
  },
];
