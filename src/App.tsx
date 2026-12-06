import { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { HighlightsSection } from './components/HighlightsSection';
import { ProgramsSection } from './components/ProgramsSection';
import { ProgramModal } from './components/ProgramModal';
import { WhySection } from './components/WhySection';
import { TrainersSection } from './components/TrainersSection';
import { MembershipSection } from './components/MembershipSection';
import { GallerySection } from './components/GallerySection';
import { ScheduleSection } from './components/ScheduleSection';
import { BmiCalculatorSection } from './components/BmiCalculatorSection';
import { FreeTrialSection } from './components/FreeTrialSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { type MembershipPlan } from './data/memberships';
import { type FitnessGoalOption, type TrainingProgram } from './data/programs';

const OBSERVED_SECTION_IDS = [
  'home',
  'programs',
  'why-iron-district',
  'trainers',
  'membership',
  'gallery',
  'schedule',
  'free-trial',
  'faq',
  'contact',
];

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [selectedProgram, setSelectedProgram] = useState<TrainingProgram | null>(null);
  const [selectedPlanId, setSelectedPlanId] = useState<MembershipPlan['id'] | null>(null);
  const [preferredGoal, setPreferredGoal] = useState<FitnessGoalOption | null>(null);

  useEffect(() => {
    const elements = OBSERVED_SECTION_IDS.map((id) =>
      document.getElementById(id)
    ).filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollToEnquiry = () => {
    const target = document.getElementById('free-trial');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectPlan = (plan: MembershipPlan) => {
    setSelectedPlanId(plan.id);
    scrollToEnquiry();
  };

  const handleBookProgram = (goal: FitnessGoalOption) => {
    setPreferredGoal(goal);
    setSelectedProgram(null);
    window.setTimeout(scrollToEnquiry, 60);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0A0A0A] text-[#F5F5F5]">
      <Header activeSection={activeSection} />

      <main className="flex-1">
        <HeroSection />
        <HighlightsSection />
        <ProgramsSection onSelectProgram={setSelectedProgram} />
        <WhySection />
        <TrainersSection />
        <MembershipSection
          selectedPlanId={selectedPlanId}
          onSelectPlan={handleSelectPlan}
        />
        <GallerySection />
        <ScheduleSection />
        <BmiCalculatorSection />
        <FreeTrialSection
          selectedPlanId={selectedPlanId}
          onClearPlan={() => setSelectedPlanId(null)}
          preferredGoal={preferredGoal}
        />
        <FaqSection />
      </main>

      <Footer />

      <ProgramModal
        program={selectedProgram}
        onClose={() => setSelectedProgram(null)}
        onBookProgram={handleBookProgram}
      />
    </div>
  );
}
