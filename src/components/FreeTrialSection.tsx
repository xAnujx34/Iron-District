import { memo, useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  Copy,
  Check,
  ExternalLink,
  Loader2,
  X,
} from 'lucide-react';
import { businessConfig } from '../config/business';
import { membershipPlans, type MembershipPlan } from '../data/memberships';
import { type FitnessGoalOption } from '../data/programs';

const FITNESS_GOALS: FitnessGoalOption[] = [
  'Weight Loss',
  'Muscle Building',
  'General Fitness',
  'Strength Training',
  'Flexibility and Mobility',
];

const TIME_SLOTS = [
  'Morning (6:00 AM – 10:00 AM)',
  'Midday (11:00 AM – 3:00 PM)',
  'Evening (5:00 PM – 9:00 PM)',
];

type MembershipSelectionValue = 'trial-only' | MembershipPlan['id'];

interface FreeTrialSectionProps {
  selectedPlanId: MembershipPlan['id'] | null;
  onClearPlan: () => void;
  preferredGoal: FitnessGoalOption | null;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  visitDate?: string;
  consent?: string;
}

function getTodayIsoDate(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function normalizeIndianPhone(raw: string): string | null {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 10 && /^[6-9]\d{9}$/.test(digits)) {
    return digits;
  }
  if (digits.length === 11 && digits.startsWith('0') && /^[6-9]\d{9}$/.test(digits.slice(1))) {
    return digits.slice(1);
  }
  if (digits.length === 12 && digits.startsWith('91') && /^[6-9]\d{9}$/.test(digits.slice(2))) {
    return digits.slice(2);
  }
  return null;
}

function getMembershipLabel(value: MembershipSelectionValue): string {
  if (value === 'trial-only') return 'Free Trial Only';
  const plan = membershipPlans.find((p) => p.id === value);
  return plan ? `${plan.name} — ${plan.price} ${plan.billingCycle}` : 'Free Trial Only';
}

export const FreeTrialSection = memo(function FreeTrialSection({
  selectedPlanId,
  onClearPlan,
  preferredGoal,
}: FreeTrialSectionProps) {
  const todayIso = useMemo(() => getTodayIsoDate(), []);

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [fitnessGoal, setFitnessGoal] = useState<FitnessGoalOption>('Strength Training');
  const [visitDate, setVisitDate] = useState(todayIso);
  const [visitTime, setVisitTime] = useState(TIME_SLOTS[0]);
  const [membershipChoice, setMembershipChoice] =
    useState<MembershipSelectionValue>('trial-only');
  const [consent, setConsent] = useState(false);

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [generatedMessage, setGeneratedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (selectedPlanId) {
      setMembershipChoice(selectedPlanId);
      setGeneratedMessage(null);
    }
  }, [selectedPlanId]);

  useEffect(() => {
    if (preferredGoal) {
      setFitnessGoal(preferredGoal);
      setGeneratedMessage(null);
    }
  }, [preferredGoal]);

  const activePlanObj = useMemo(
    () =>
      membershipChoice !== 'trial-only'
        ? membershipPlans.find((p) => p.id === membershipChoice) ?? null
        : null,
    [membershipChoice]
  );

  const validate = (): FormErrors => {
    const next: FormErrors = {};

    if (fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name (at least 2 characters).';
    }

    if (!normalizeIndianPhone(phone)) {
      next.phone = 'Enter a valid 10-digit Indian mobile number (starts with 6–9).';
    }

    const trimmedEmail = email.trim();
    if (trimmedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      next.email = 'Enter a valid email address or leave this field blank.';
    }

    if (!visitDate || visitDate < todayIso) {
      next.visitDate = 'Please select today or a future visit date.';
    }

    if (!consent) {
      next.consent = 'Please confirm consent to generate your trial enquiry.';
    }

    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);
    const normalizedPhone = normalizeIndianPhone(phone) ?? phone.trim();

    window.setTimeout(() => {
      const lines = [
        `Hello ${businessConfig.name} Team,`,
        ``,
        `I would like to enquire about a Free Trial / Membership:`,
        `• Name: ${fullName.trim()}`,
        `• Mobile: +91 ${normalizedPhone}`,
        ...(email.trim() ? [`• Email: ${email.trim()}`] : []),
        `• Fitness Goal: ${fitnessGoal}`,
        `• Preferred Visit Date: ${visitDate}`,
        `• Preferred Time: ${visitTime}`,
        `• Membership Interest: ${getMembershipLabel(membershipChoice)}`,
      ];
      setGeneratedMessage(lines.join('\n'));
      setCopied(false);
      setIsSubmitting(false);
    }, 240);
  };

  const handleCopy = async () => {
    if (!generatedMessage) return;
    try {
      await navigator.clipboard.writeText(generatedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleResetSuccess = () => {
    setGeneratedMessage(null);
    setCopied(false);
  };

  const hasWhatsAppConfigured = businessConfig.whatsappNumber.trim().length > 0;
  const whatsappUrl =
    hasWhatsAppConfigured && generatedMessage
      ? `https://wa.me/${businessConfig.whatsappNumber.replace(/\D/g, '')}?text=${encodeURIComponent(
          generatedMessage
        )}`
      : null;

  return (
    <section
      id="free-trial"
      className="cv-auto py-16 md:py-24 border-b border-[#2C2C2C] industrial-grid-bg"
    >
      <div className="max-w-[1280px] mx-auto px-5 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <div className="lg:col-span-5 flex flex-col gap-6">
          <span className="text-xs font-semibold uppercase tracking-[1px] text-[#C7F542]">
            Complimentary Session
          </span>
          <h2 className="font-headline text-[34px] leading-[36px] md:text-[56px] md:leading-[56px] font-bold uppercase tracking-[-0.75px] text-[#F5F5F5]">
            BOOK YOUR FREE TRIAL
          </h2>
          <p className="text-sm md:text-base leading-relaxed text-[#929292] text-pretty">
            Step onto the floor for a complimentary guided session. Test our racks, meet a coach, and prepare a WhatsApp-ready enquiry before you commit.
          </p>

          <div className="border-t border-[#2C2C2C] pt-6 flex flex-col gap-3">
            <div className="flex items-center gap-3 text-sm text-[#F5F5F5]">
              <CheckCircle2 className="w-4 h-4 text-[#C7F542] shrink-0" aria-hidden="true" />
              <span>Full 1-day access to all 5 training zones</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-[#F5F5F5]">
              <CheckCircle2 className="w-4 h-4 text-[#C7F542] shrink-0" aria-hidden="true" />
              <span>15-minute movement & goal orientation</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-[#F5F5F5]">
              <CheckCircle2 className="w-4 h-4 text-[#C7F542] shrink-0" aria-hidden="true" />
              <span>Zero pressure sales pitch</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 bg-[#151515] border border-[#2C2C2C] rounded-[2px] p-5 sm:p-8">
          {/* Selected Plan Confirmation Banner */}
          {activePlanObj && (
            <div
              role="status"
              className="mb-6 p-4 bg-[#0F0F0F] border border-[#C7F542] rounded-[2px] flex items-center justify-between gap-4"
            >
              <div className="flex flex-col gap-0.5">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#C7F542]">
                  Selected Membership Plan
                </span>
                <span className="text-sm font-semibold text-[#F5F5F5]">
                  {activePlanObj.name} — {activePlanObj.price}{' '}
                  <span className="text-[#929292] font-normal">
                    {activePlanObj.billingCycle}
                  </span>
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setMembershipChoice('trial-only');
                  onClearPlan();
                }}
                aria-label="Clear selected plan"
                className="inline-flex items-center gap-1 text-xs font-semibold uppercase text-[#929292] hover:text-[#F5F5F5] py-1.5 px-2"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Clear</span>
              </button>
            </div>
          )}

          {generatedMessage ? (
            <div className="flex flex-col gap-5" aria-live="polite">
              <div className="flex items-center gap-2.5 text-[#C7F542]">
                <CheckCircle2 className="w-6 h-6 shrink-0" aria-hidden="true" />
                <h3 className="font-headline text-[28px] leading-tight font-bold uppercase">
                  {hasWhatsAppConfigured
                    ? 'WhatsApp Enquiry Ready'
                    : 'Demo Enquiry Draft Ready'}
                </h3>
              </div>

              <p className="text-sm text-[#929292]">
                {hasWhatsAppConfigured
                  ? 'Review your formatted enquiry message below. Continue to WhatsApp to send it directly to our front desk, or copy the message.'
                  : 'No live WhatsApp business number is currently configured in this demo. Review and copy your formatted enquiry message below.'}
              </p>

              <pre className="bg-[#0A0A0A] border border-[#2C2C2C] rounded-[2px] p-4 text-xs sm:text-sm text-[#F5F5F5] whitespace-pre-wrap font-sans leading-relaxed">
                {generatedMessage}
              </pre>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                {whatsappUrl && (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-[#C7F542] text-[#0A0A0A] hover:bg-[#DAFF74] px-6 py-3.5 rounded-[2px] text-xs font-semibold uppercase tracking-wider transition-colors"
                  >
                    <span>Continue to WhatsApp</span>
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </a>
                )}

                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center justify-center gap-2 bg-[#0A0A0A] border border-[#F5F5F5] text-[#F5F5F5] hover:border-[#C7F542] hover:text-[#C7F542] px-5 py-3.5 rounded-[2px] text-xs font-semibold uppercase tracking-wider transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-[#C7F542]" aria-hidden="true" />
                      <span>Copied Enquiry</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" aria-hidden="true" />
                      <span>Copy Enquiry Message</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleResetSuccess}
                  className="px-4 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#929292] hover:text-[#F5F5F5] transition-colors"
                >
                  Edit Details
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Full Name */}
              <label className="flex flex-col gap-2">
                <span className="text-xs font-semibold uppercase tracking-[0.75px] text-[#F5F5F5]">
                  Full name <span className="text-[#C7F542]">*</span>
                </span>
                <input
                  id="trial-name"
                  type="text"
                  autoComplete="name"
                  placeholder="e.g. Aarav Rawat"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  aria-invalid={Boolean(errors.fullName)}
                  aria-describedby={errors.fullName ? 'trial-name-error' : undefined}
                  className={`w-full h-12 bg-[#0F0F0F] border text-[#F5F5F5] placeholder:text-[#929292] px-4 rounded-[2px] text-sm focus:outline-none focus-visible:ring-1 ${
                    errors.fullName
                      ? 'border-[#FF5449] focus:border-[#FF5449] focus-visible:ring-[#FF5449]'
                      : 'border-[#2C2C2C] focus:border-[#C7F542] focus-visible:ring-[#C7F542]'
                  }`}
                />
                {errors.fullName && (
                  <span id="trial-name-error" role="alert" className="text-xs text-[#FF5449]">
                    {errors.fullName}
                  </span>
                )}
              </label>

              {/* Indian Mobile Number */}
              <label className="flex flex-col gap-2">
                <span className="text-xs font-semibold uppercase tracking-[0.75px] text-[#F5F5F5]">
                  Mobile number (India) <span className="text-[#C7F542]">*</span>
                </span>
                <input
                  id="trial-phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="+91 98765 43210"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? 'trial-phone-error' : undefined}
                  className={`w-full h-12 bg-[#0F0F0F] border text-[#F5F5F5] placeholder:text-[#929292] px-4 rounded-[2px] text-sm tabular-nums focus:outline-none focus-visible:ring-1 ${
                    errors.phone
                      ? 'border-[#FF5449] focus:border-[#FF5449] focus-visible:ring-[#FF5449]'
                      : 'border-[#2C2C2C] focus:border-[#C7F542] focus-visible:ring-[#C7F542]'
                  }`}
                />
                {errors.phone && (
                  <span id="trial-phone-error" role="alert" className="text-xs text-[#FF5449]">
                    {errors.phone}
                  </span>
                )}
              </label>

              {/* Optional Email */}
              <label className="flex flex-col gap-2">
                <span className="text-xs font-semibold uppercase tracking-[0.75px] text-[#F5F5F5]">
                  Email <span className="text-[#929292] font-normal">(Optional)</span>
                </span>
                <input
                  id="trial-email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'trial-email-error' : undefined}
                  className={`w-full h-12 bg-[#0F0F0F] border text-[#F5F5F5] placeholder:text-[#929292] px-4 rounded-[2px] text-sm focus:outline-none focus-visible:ring-1 ${
                    errors.email
                      ? 'border-[#FF5449] focus:border-[#FF5449] focus-visible:ring-[#FF5449]'
                      : 'border-[#2C2C2C] focus:border-[#C7F542] focus-visible:ring-[#C7F542]'
                  }`}
                />
                {errors.email && (
                  <span id="trial-email-error" role="alert" className="text-xs text-[#FF5449]">
                    {errors.email}
                  </span>
                )}
              </label>

              {/* Membership Selection */}
              <label className="flex flex-col gap-2">
                <span className="text-xs font-semibold uppercase tracking-[0.75px] text-[#F5F5F5]">
                  Membership selection
                </span>
                <select
                  id="trial-membership"
                  value={membershipChoice}
                  onChange={(e) =>
                    setMembershipChoice(e.target.value as MembershipSelectionValue)
                  }
                  className="w-full h-12 bg-[#0F0F0F] border border-[#2C2C2C] text-[#F5F5F5] px-4 rounded-[2px] text-sm focus:border-[#C7F542] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C7F542]"
                >
                  <option value="trial-only">Free Trial Only</option>
                  {membershipPlans.map((plan) => (
                    <option key={plan.id} value={plan.id}>
                      {plan.name} — {plan.price} {plan.billingCycle}
                    </option>
                  ))}
                </select>
              </label>

              {/* Fitness Goal */}
              <label className="sm:col-span-2 flex flex-col gap-2">
                <span className="text-xs font-semibold uppercase tracking-[0.75px] text-[#F5F5F5]">
                  Fitness goal
                </span>
                <select
                  id="trial-goal"
                  value={fitnessGoal}
                  onChange={(e) => setFitnessGoal(e.target.value as FitnessGoalOption)}
                  className="w-full h-12 bg-[#0F0F0F] border border-[#2C2C2C] text-[#F5F5F5] px-4 rounded-[2px] text-sm focus:border-[#C7F542] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C7F542]"
                >
                  {FITNESS_GOALS.map((goal) => (
                    <option key={goal} value={goal}>
                      {goal}
                    </option>
                  ))}
                </select>
              </label>

              {/* Preferred Visit Date */}
              <label className="flex flex-col gap-2">
                <span className="text-xs font-semibold uppercase tracking-[0.75px] text-[#F5F5F5]">
                  Preferred visit date <span className="text-[#C7F542]">*</span>
                </span>
                <input
                  id="trial-date"
                  type="date"
                  min={todayIso}
                  value={visitDate}
                  onChange={(e) => setVisitDate(e.target.value)}
                  aria-invalid={Boolean(errors.visitDate)}
                  aria-describedby={errors.visitDate ? 'trial-date-error' : undefined}
                  className={`w-full h-12 bg-[#0F0F0F] border text-[#F5F5F5] px-4 rounded-[2px] text-sm tabular-nums focus:outline-none focus-visible:ring-1 ${
                    errors.visitDate
                      ? 'border-[#FF5449] focus:border-[#FF5449] focus-visible:ring-[#FF5449]'
                      : 'border-[#2C2C2C] focus:border-[#C7F542] focus-visible:ring-[#C7F542]'
                  }`}
                />
                {errors.visitDate && (
                  <span id="trial-date-error" role="alert" className="text-xs text-[#FF5449]">
                    {errors.visitDate}
                  </span>
                )}
              </label>

              {/* Preferred Time */}
              <label className="flex flex-col gap-2">
                <span className="text-xs font-semibold uppercase tracking-[0.75px] text-[#F5F5F5]">
                  Preferred time
                </span>
                <select
                  id="trial-time"
                  value={visitTime}
                  onChange={(e) => setVisitTime(e.target.value)}
                  className="w-full h-12 bg-[#0F0F0F] border border-[#2C2C2C] text-[#F5F5F5] px-4 rounded-[2px] text-sm focus:border-[#C7F542] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C7F542]"
                >
                  {TIME_SLOTS.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </label>

              {/* Consent Checkbox */}
              <div className="sm:col-span-2 flex flex-col gap-1.5 pt-1">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    id="trial-consent"
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    aria-invalid={Boolean(errors.consent)}
                    aria-describedby={errors.consent ? 'trial-consent-error' : undefined}
                    className="mt-0.5 w-5 h-5 rounded-[2px] bg-[#0F0F0F] border-[#2C2C2C] text-[#C7F542] focus:ring-[#C7F542] focus:ring-offset-[#151515]"
                  />
                  <span className="text-xs sm:text-sm text-[#929292] leading-relaxed">
                    I agree to prepare this enquiry details summary for scheduling my complimentary visit at {businessConfig.name}.
                  </span>
                </label>
                {errors.consent && (
                  <span id="trial-consent-error" role="alert" className="text-xs text-[#FF5449]">
                    {errors.consent}
                  </span>
                )}
              </div>

              <div className="sm:col-span-2 pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full h-13 inline-flex items-center justify-center gap-2 bg-[#C7F542] text-[#0A0A0A] hover:bg-[#DAFF74] disabled:opacity-70 px-6 py-4 rounded-[2px] text-sm font-semibold uppercase tracking-wider transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C7F542]"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                      <span>Preparing Enquiry...</span>
                    </>
                  ) : (
                    <span>Prepare Free Trial Enquiry</span>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
});

export default FreeTrialSection;
