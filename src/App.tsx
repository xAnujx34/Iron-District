import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { HighlightsSection } from './components/HighlightsSection';
import { ProgramsSection } from './components/ProgramsSection';
import { WhySection } from './components/WhySection';
import { TrainersSection } from './components/TrainersSection';
import { MembershipSection } from './components/MembershipSection';
import { type MembershipPlan } from './data/memberships';
import { type FitnessGoalOption, type TrainingProgram } from './data/programs';

// Code-split non-critical below-the-fold sections and on-demand modal
const GallerySection = lazy(() => import('./components/GallerySection'));
const ScheduleSection = lazy(() => import('./components/ScheduleSection'));
const BmiCalculatorSection = lazy(() => import('./components/BmiCalculatorSection'));
const FreeTrialSection = lazy(() => import('./components/FreeTrialSection'));
const FaqSection = lazy(() => import('./components/FaqSection'));
const Footer = lazy(() => import('./components/Footer'));
const ProgramModal = lazy(() => import('./components/ProgramModal'));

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

function SectionPlaceholder({ id, minHeight }: { id: string; minHeight: string }) {
  return (
    <div
      id={id}
      aria-hidden="true"
      className={`${minHeight} bg-[#0A0A0A] border-b border-[#2C2C2C]`}
    />
  );
}

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [selectedProgram, setSelectedProgram] = useState<TrainingProgram | null>(null);
  const [selectedPlanId, setSelectedPlanId] = useState<MembershipPlan['id'] | null>(null);
  const [preferredGoal, setPreferredGoal] = useState<FitnessGoalOption | null>(null);
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const observedSet = new Set<Element>();

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        const nextId = visible[0]?.target?.id;
        if (nextId) {
          setActiveSection((prev) => (prev === nextId ? prev : nextId));
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    const observeAvailableSections = () => {
      for (const id of OBSERVED_SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && !observedSet.has(el)) {
          observedSet.add(el);
          observer.observe(el);
        }
      }
    };

    observeAvailableSections();

    const mutationObserver = new MutationObserver(() => {
      observeAvailableSections();
      if (observedSet.size >= OBSERVED_SECTION_IDS.length) {
        mutationObserver.disconnect();
      }
    });

    if (rootRef.current) {
      mutationObserver.observe(rootRef.current, { childList: true, subtree: true });
    }

    return () => {
      mutationObserver.disconnect();
      observer.disconnect();
    };
  }, []);

  const scrollToEnquiry = useCallback(() => {
    const target = document.getElementById('free-trial');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSelectPlan = useCallback(
    (plan: MembershipPlan) => {
      setSelectedPlanId(plan.id);
      scrollToEnquiry();
    },
    [scrollToEnquiry]
  );

  const handleClearPlan = useCallback(() => {
    setSelectedPlanId(null);
  }, []);

  const handleCloseProgram = useCallback(() => {
    setSelectedProgram(null);
  }, []);

  const handleBookProgram = useCallback(
    (goal: FitnessGoalOption) => {
      setPreferredGoal(goal);
      setSelectedProgram(null);
      window.setTimeout(scrollToEnquiry, 60);
    },
    [scrollToEnquiry]
  );

  return (
    <div ref={rootRef} className="min-h-screen flex flex-col bg-[#0A0A0A] text-[#F5F5F5]">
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

        <Suspense fallback={<SectionPlaceholder id="gallery" minHeight="min-h-[640px]" />}>
          <GallerySection />
        </Suspense>

        <Suspense fallback={<SectionPlaceholder id="schedule" minHeight="min-h-[520px]" />}>
          <ScheduleSection />
        </Suspense>

        <Suspense fallback={<SectionPlaceholder id="bmi-calculator" minHeight="min-h-[320px]" />}>
          <BmiCalculatorSection />
        </Suspense>

        <Suspense fallback={<SectionPlaceholder id="free-trial" minHeight="min-h-[640px]" />}>
          <FreeTrialSection
            selectedPlanId={selectedPlanId}
            onClearPlan={handleClearPlan}
            preferredGoal={preferredGoal}
          />
        </Suspense>

        <Suspense fallback={<SectionPlaceholder id="faq" minHeight="min-h-[480px]" />}>
          <FaqSection />
        </Suspense>
      </main>

      <Suspense fallback={<SectionPlaceholder id="contact" minHeight="min-h-[360px]" />}>
        <Footer />
      </Suspense>

      {selectedProgram && (
        <Suspense fallback={null}>
          <ProgramModal
            program={selectedProgram}
            onClose={handleCloseProgram}
            onBookProgram={handleBookProgram}
          />
        </Suspense>
      )}
    </div>
  );
}
