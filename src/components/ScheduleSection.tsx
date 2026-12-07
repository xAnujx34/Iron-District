import { memo, useMemo, useState } from 'react';
import { CalendarX2 } from 'lucide-react';
import {
  classSchedule,
  scheduleClassTypes,
  scheduleDayTabs,
  type ScheduleClassType,
  type ScheduleDayGroup,
} from '../data/schedule';

export const ScheduleSection = memo(function ScheduleSection() {
  const [selectedDay, setSelectedDay] = useState<ScheduleDayGroup>('mwf');
  const [selectedType, setSelectedType] = useState<ScheduleClassType>('All');

  const filteredClasses = useMemo(() => {
    return classSchedule.filter((item) => {
      const dayMatches = selectedDay === 'all' || item.dayGroup === selectedDay;
      const typeMatches = selectedType === 'All' || item.classType === selectedType;
      return dayMatches && typeMatches;
    });
  }, [selectedDay, selectedType]);

  const handleResetFilters = () => {
    setSelectedDay('all');
    setSelectedType('All');
  };

  return (
    <section
      id="schedule"
      className="cv-auto py-16 md:py-24 bg-[#0F0F0F] border-b border-[#2C2C2C]"
    >
      <div className="max-w-[1280px] mx-auto px-5 md:px-10 flex flex-col gap-8 md:gap-10">
        <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[#2C2C2C] pb-6">
          <div className="flex flex-col gap-2">
            <span className="text-xs font-semibold uppercase tracking-[1px] text-[#C7F542]">
              Weekly Timetable · Sample Schedule
            </span>
            <h2 className="font-headline text-[34px] leading-[36px] md:text-[56px] md:leading-[56px] font-bold uppercase tracking-[-0.75px] text-[#F5F5F5]">
              CLASS SCHEDULE
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter schedule by day"
            className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2"
          >
            {scheduleDayTabs.map((tab) => {
              const active = selectedDay === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedDay(tab.id)}
                  className={`px-3.5 py-2.5 rounded-[2px] text-xs font-semibold uppercase tracking-wider whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C7F542] ${
                    active
                      ? 'bg-[#C7F542] text-[#0A0A0A]'
                      : 'bg-[#151515] border border-[#2C2C2C] text-[#929292] hover:text-[#F5F5F5] hover:border-[#3E3E3E]'
                  }`}
                >
                  <span className="sm:hidden">{tab.shortLabel}</span>
                  <span className="hidden sm:inline">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </header>

        {/* Class Type Filter Bar */}
        <div
          role="group"
          aria-label="Filter schedule by class type"
          className="flex flex-wrap items-center gap-2"
        >
          <span className="text-xs font-semibold uppercase tracking-wider text-[#929292] mr-2">
            Discipline:
          </span>
          {scheduleClassTypes.map((type) => {
            const active = selectedType === type;
            return (
              <button
                key={type}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedType(type)}
                className={`px-3 py-1.5 rounded-[2px] text-xs font-semibold uppercase tracking-wider whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C7F542] ${
                  active
                    ? 'bg-[#F5F5F5] text-[#0A0A0A]'
                    : 'bg-[#151515] border border-[#2C2C2C] text-[#929292] hover:text-[#F5F5F5]'
                }`}
              >
                {type}
              </button>
            );
          })}
        </div>

        {/* Empty State */}
        {filteredClasses.length === 0 ? (
          <div className="bg-[#151515] border border-[#2C2C2C] rounded-[2px] p-10 flex flex-col items-center justify-center text-center gap-4">
            <CalendarX2 className="w-8 h-8 text-[#C7F542]" aria-hidden="true" />
            <div className="flex flex-col gap-1">
              <h3 className="font-headline text-[24px] font-bold uppercase text-[#F5F5F5]">
                No matching classes on this day
              </h3>
              <p className="text-sm text-[#929292] max-w-md">
                No {selectedType} sessions are scheduled for the selected day block. Try switching days or viewing the full weekly timetable.
              </p>
            </div>
            <button
              type="button"
              onClick={handleResetFilters}
              className="px-5 py-2.5 bg-[#C7F542] text-[#0A0A0A] hover:bg-[#DAFF74] rounded-[2px] text-xs font-semibold uppercase tracking-wider transition-colors"
            >
              Show All Classes
            </button>
          </div>
        ) : (
          <>
            {/* Desktop Timetable */}
            <div className="hidden md:block bg-[#151515] border border-[#2C2C2C] rounded-[2px] overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#2C2C2C] bg-[#1E1E1E]">
                    {selectedDay === 'all' && (
                      <th className="py-4 px-6 text-xs font-semibold uppercase tracking-[0.75px] text-[#929292]">
                        Days
                      </th>
                    )}
                    <th className="py-4 px-6 text-xs font-semibold uppercase tracking-[0.75px] text-[#929292]">
                      Time
                    </th>
                    <th className="py-4 px-6 text-xs font-semibold uppercase tracking-[0.75px] text-[#929292]">
                      Class
                    </th>
                    <th className="py-4 px-6 text-xs font-semibold uppercase tracking-[0.75px] text-[#929292]">
                      Discipline
                    </th>
                    <th className="py-4 px-6 text-xs font-semibold uppercase tracking-[0.75px] text-[#929292]">
                      Zone
                    </th>
                    <th className="py-4 px-6 text-xs font-semibold uppercase tracking-[0.75px] text-[#929292]">
                      Trainer
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#2C2C2C]">
                  {filteredClasses.map((item) => (
                    <tr
                      key={item.id}
                      className="hover:bg-[#1E1E1E] transition-colors duration-150"
                    >
                      {selectedDay === 'all' && (
                        <td className="py-4 px-6 text-sm text-[#929292] whitespace-nowrap">
                          {item.dayLabel}
                        </td>
                      )}
                      <td className="py-4 px-6 text-sm text-[#C7F542] font-medium tabular-nums whitespace-nowrap">
                        {item.time}
                      </td>
                      <td className="py-4 px-6 text-base font-semibold text-[#F5F5F5]">
                        {item.title}
                      </td>
                      <td className="py-4 px-6 text-sm text-[#929292]">
                        {item.classType}
                      </td>
                      <td className="py-4 px-6 text-sm text-[#929292]">
                        {item.zone}
                      </td>
                      <td className="py-4 px-6 text-sm text-[#F5F5F5]">
                        {item.trainer}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Card List */}
            <div className="md:hidden flex flex-col gap-3">
              {filteredClasses.map((item) => (
                <article
                  key={item.id}
                  className="bg-[#151515] border border-[#2C2C2C] p-4 rounded-[2px] flex flex-col gap-1.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#C7F542] tabular-nums">
                      {item.time}
                    </span>
                    <span className="text-xs text-[#929292]">{item.dayLabel}</span>
                  </div>
                  <h3 className="text-base font-semibold text-[#F5F5F5]">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#929292]">
                    {item.classType} · {item.zone} · {item.trainer}
                  </p>
                </article>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
});

export default ScheduleSection;
