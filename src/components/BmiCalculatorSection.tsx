import { memo, useState, type FormEvent } from 'react';
import { RotateCcw, Scale } from 'lucide-react';

interface BmiResult {
  value: number;
  category: 'Underweight' | 'Normal weight' | 'Overweight' | 'Obesity';
  rangeText: string;
  barColorClass: string;
}

function classifyBmi(bmi: number): BmiResult {
  if (bmi < 18.5) {
    return {
      value: bmi,
      category: 'Underweight',
      rangeText: 'Below 18.5',
      barColorClass: 'bg-[#F5F5F5]',
    };
  }
  if (bmi < 25) {
    return {
      value: bmi,
      category: 'Normal weight',
      rangeText: '18.5 – 24.9',
      barColorClass: 'bg-[#C7F542]',
    };
  }
  if (bmi < 30) {
    return {
      value: bmi,
      category: 'Overweight',
      rangeText: '25.0 – 29.9',
      barColorClass: 'bg-[#F59E0B]',
    };
  }
  return {
    value: bmi,
    category: 'Obesity',
    rangeText: '30.0 and above',
    barColorClass: 'bg-[#FF5449]',
  };
}

export const BmiCalculatorSection = memo(function BmiCalculatorSection() {
  const [heightCm, setHeightCm] = useState('');
  const [weightKg, setWeightKg] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<BmiResult | null>(null);

  const handleCalculate = (e: FormEvent) => {
    e.preventDefault();
    const h = Number(heightCm);
    const w = Number(weightKg);

    if (!heightCm.trim() || Number.isNaN(h) || h < 90 || h > 250) {
      setError('Please enter a valid height between 90 cm and 250 cm.');
      setResult(null);
      return;
    }

    if (!weightKg.trim() || Number.isNaN(w) || w < 25 || w > 250) {
      setError('Please enter a valid weight between 25 kg and 250 kg.');
      setResult(null);
      return;
    }

    const heightMeters = h / 100;
    const bmi = w / (heightMeters * heightMeters);
    setError(null);
    setResult(classifyBmi(Number(bmi.toFixed(1))));
  };

  const handleReset = () => {
    setHeightCm('');
    setWeightKg('');
    setError(null);
    setResult(null);
  };

  return (
    <section
      id="bmi-calculator"
      aria-label="BMI Screening Utility"
      className="cv-auto py-14 md:py-16 bg-[#0A0A0A] border-b border-[#2C2C2C]"
    >
      <div className="max-w-[1280px] mx-auto px-5 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div className="lg:col-span-5 flex flex-col gap-3">
          <span className="text-xs font-semibold uppercase tracking-[1px] text-[#C7F542]">
            Fitness Utility
          </span>
          <h2 className="font-headline text-[32px] leading-[34px] md:text-[42px] md:leading-[44px] font-bold uppercase tracking-[-0.5px] text-[#F5F5F5]">
            BMI CALCULATOR
          </h2>
          <p className="text-sm text-[#929292] text-pretty">
            Calculate your Body Mass Index using metric inputs as a quick baseline reference before starting your training block.
          </p>
          <p className="text-xs text-[#929292]/80 border-t border-[#1E1E1E] pt-3 mt-1">
            Disclaimer: BMI is a limited screening measure and not an individual health diagnosis. Inputs remain local to your browser and are never collected or transmitted.
          </p>
        </div>

        <div className="lg:col-span-7 bg-[#151515] border border-[#2C2C2C] rounded-[2px] p-5 md:p-7">
          <form onSubmit={handleCalculate} noValidate className="flex flex-col gap-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-2">
                <span className="text-xs font-semibold uppercase tracking-[0.75px] text-[#F5F5F5]">
                  Height (cm)
                </span>
                <input
                  type="number"
                  inputMode="decimal"
                  min={90}
                  max={250}
                  step="0.5"
                  placeholder="e.g. 175"
                  value={heightCm}
                  onChange={(e) => setHeightCm(e.target.value)}
                  className="w-full h-12 bg-[#0F0F0F] border border-[#2C2C2C] text-[#F5F5F5] placeholder:text-[#929292] px-4 rounded-[2px] text-sm tabular-nums focus:border-[#C7F542] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C7F542]"
                />
              </label>

              <label className="flex flex-col gap-2">
                <span className="text-xs font-semibold uppercase tracking-[0.75px] text-[#F5F5F5]">
                  Weight (kg)
                </span>
                <input
                  type="number"
                  inputMode="decimal"
                  min={25}
                  max={250}
                  step="0.5"
                  placeholder="e.g. 72"
                  value={weightKg}
                  onChange={(e) => setWeightKg(e.target.value)}
                  className="w-full h-12 bg-[#0F0F0F] border border-[#2C2C2C] text-[#F5F5F5] placeholder:text-[#929292] px-4 rounded-[2px] text-sm tabular-nums focus:border-[#C7F542] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C7F542]"
                />
              </label>
            </div>

            {error && (
              <p role="alert" className="text-sm text-[#FF5449]">
                {error}
              </p>
            )}

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 bg-[#C7F542] text-[#0A0A0A] hover:bg-[#DAFF74] px-6 py-3 rounded-[2px] text-xs font-semibold uppercase tracking-wider whitespace-nowrap transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C7F542]"
              >
                <Scale className="w-4 h-4" aria-hidden="true" />
                <span>Calculate BMI</span>
              </button>

              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center justify-center gap-2 bg-transparent border border-[#2C2C2C] text-[#F5F5F5] hover:border-[#F5F5F5] px-5 py-3 rounded-[2px] text-xs font-semibold uppercase tracking-wider whitespace-nowrap transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C7F542]"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Reset</span>
              </button>
            </div>
          </form>

          {result && (
            <div
              aria-live="polite"
              className="mt-6 pt-5 border-t border-[#2C2C2C] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="flex items-baseline gap-3">
                <span className="font-headline text-[42px] leading-none font-bold text-[#C7F542] tabular-nums">
                  {result.value.toFixed(1)}
                </span>
                <span className="text-xs uppercase tracking-wider text-[#929292]">
                  kg/m²
                </span>
              </div>

              <div className="flex flex-col sm:items-end gap-1">
                <div className="flex items-center gap-2">
                  <span
                    className={`inline-block w-3 h-3 rounded-[1px] ${result.barColorClass}`}
                    aria-hidden="true"
                  />
                  <span className="text-base font-semibold text-[#F5F5F5]">
                    {result.category}
                  </span>
                </div>
                <span className="text-xs text-[#929292] tabular-nums">
                  Adult reference range: {result.rangeText}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
});

export default BmiCalculatorSection;
