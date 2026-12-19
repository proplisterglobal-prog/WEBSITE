import { useState, type KeyboardEvent } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { PROCESS_STEPS } from '../data/siteContent';
import { Reveal } from './Reveal';

export function ProcessTimelineSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStep = PROCESS_STEPS[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? PROCESS_STEPS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === PROCESS_STEPS.length - 1 ? 0 : prev + 1));
  };

  const handleTabKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handlePrev();
    } else if (e.key === 'Home') {
      e.preventDefault();
      setActiveIndex(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      setActiveIndex(PROCESS_STEPS.length - 1);
    }
  };

  return (
    <section id="process" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-3 text-sm font-semibold text-[#9A7D3A]">
                <span className="h-px w-8 bg-[#D6B875]" aria-hidden="true" />
                Our Sales Execution Process
              </p>
              <h2 className="mt-4 font-serif text-3xl leading-[1.15] font-medium text-[#102D59] sm:text-4xl lg:text-[2.75rem]">
                Seven disciplined stages from evaluation to post-sales handover
              </h2>
            </div>

            <div className="hidden items-center gap-2 lg:flex">
              <span className="mr-2 text-xs font-medium text-[#3C4B62]">
                Stage {activeStep.number} / 07
              </span>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous process step"
                className="inline-flex h-11 w-11 items-center justify-center border border-[#DFE5EE] text-[#102D59] transition-colors hover:border-[#102D59] hover:bg-[#102D59] hover:text-white"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next process step"
                className="inline-flex h-11 w-11 items-center justify-center border border-[#DFE5EE] text-[#102D59] transition-colors hover:border-[#102D59] hover:bg-[#102D59] hover:text-white"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </Reveal>

        {/* Desktop interactive horizontal 7-step timeline */}
        <Reveal delayMs={100} className="mt-14 hidden lg:block">
          <div
            className="relative"
            role="tablist"
            aria-label="Sales execution stages"
            onKeyDown={handleTabKeyDown}
          >
            <div className="absolute inset-x-0 top-5 h-px bg-[#DFE5EE]" aria-hidden="true" />
            <div
              className="absolute left-0 top-5 h-[2px] bg-[#D6B875] transition-all duration-300"
              style={{ width: `${(activeIndex / (PROCESS_STEPS.length - 1)) * 100}%` }}
              aria-hidden="true"
            />

            <div className="relative grid grid-cols-7 gap-2">
              {PROCESS_STEPS.map((step, index) => {
                const isActive = index === activeIndex;
                const isCompleted = index < activeIndex;
                return (
                  <button
                    key={step.number}
                    type="button"
                    role="tab"
                    id={`step-tab-${step.number}`}
                    aria-selected={isActive}
                    aria-controls={`step-panel-${step.number}`}
                    onClick={() => setActiveIndex(index)}
                    className="group flex flex-col items-start text-left focus-visible:outline-[#D6B875]"
                  >
                    <span
                      className={`flex h-10 w-10 items-center justify-center border text-xs font-semibold transition-all duration-200 ${
                        isActive
                          ? 'border-[#102D59] bg-[#102D59] text-[#E3CB96] scale-105'
                          : isCompleted
                            ? 'border-[#D6B875] bg-[#D6B875] text-[#102D59]'
                            : 'border-[#DFE5EE] bg-white text-[#3C4B62] group-hover:border-[#D6B875] group-hover:text-[#102D59]'
                      }`}
                    >
                      {step.number}
                    </span>
                    <span
                      className={`mt-4 pr-2 text-sm leading-snug font-medium transition-colors ${
                        isActive
                          ? 'text-[#102D59]'
                          : 'text-[#3C4B62] group-hover:text-[#102D59]'
                      }`}
                    >
                      {step.shortTitle}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active step detail panel */}
          <div
            key={activeStep.number}
            id={`step-panel-${activeStep.number}`}
            role="tabpanel"
            aria-labelledby={`step-tab-${activeStep.number}`}
            className="animate-panel-fade mt-10 grid grid-cols-12 border border-[#DFE5EE] bg-[#F3F5F8]"
          >
            <div className="col-span-5 border-r border-[#DFE5EE] bg-white p-10">
              <p className="text-sm font-semibold text-[#9A7D3A]">
                Stage {activeStep.number} of 07
              </p>
              <h3 className="mt-3 font-serif text-3xl font-medium text-[#102D59]">
                {activeStep.title}
              </h3>
              <p className="mt-4 text-base leading-relaxed text-[#3C4B62]">
                {activeStep.objective}
              </p>
            </div>

            <div className="col-span-7 flex flex-col justify-between p-10">
              <div>
                <p className="text-sm font-semibold text-[#102D59]">Key Activities</p>
                <ul className="mt-4 space-y-3">
                  {activeStep.activities.map((activity) => (
                    <li
                      key={activity}
                      className="flex items-start gap-3 text-sm leading-relaxed text-[#3C4B62]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#9A7D3A]"
                        aria-hidden="true"
                      />
                      <span>{activity}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 border-t border-[#DFE5EE] pt-5">
                <p className="text-xs font-semibold tracking-[0.06em] text-[#9A7D3A]">
                  Developer outcome
                </p>
                <p className="mt-1.5 text-sm font-medium text-[#102D59]">{activeStep.outcome}</p>
              </div>
            </div>
          </div>

          {/* Subtle scannable full sequence overview */}
          <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-[#3C4B62]">
            {PROCESS_STEPS.map((step, i) => (
              <span key={step.number} className="inline-flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setActiveIndex(i)}
                  className={`transition-colors hover:text-[#102D59] ${
                    i === activeIndex ? 'font-semibold text-[#102D59]' : ''
                  }`}
                >
                  {step.title}
                </button>
                {i < PROCESS_STEPS.length - 1 && (
                  <span className="text-[#D6B875]" aria-hidden="true">
                    /
                  </span>
                )}
              </span>
            ))}
          </div>
        </Reveal>

        {/* Mobile / tablet interactive pill selector + detail card + full vertical timeline */}
        <div className="mt-10 lg:hidden">
          <div
            className="flex gap-2 overflow-x-auto pb-3"
            role="tablist"
            aria-label="Jump to sales execution stage"
          >
            {PROCESS_STEPS.map((step, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={step.number}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIndex(idx)}
                  className={`shrink-0 border px-3.5 py-2 text-xs font-semibold transition-colors ${
                    isActive
                      ? 'border-[#102D59] bg-[#102D59] text-[#E3CB96]'
                      : 'border-[#DFE5EE] bg-[#F3F5F8] text-[#102D59] hover:border-[#D6B875]'
                  }`}
                >
                  {step.number} · {step.shortTitle}
                </button>
              );
            })}
          </div>

          <div
            key={`mobile-${activeStep.number}`}
            className="animate-panel-fade mt-3 border border-[#D6B875] bg-[#F3F5F8] p-6"
          >
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold text-[#9A7D3A]">
                Stage {activeStep.number} of 07
              </p>
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous stage"
                  className="inline-flex h-8 w-8 items-center justify-center border border-[#DFE5EE] bg-white text-[#102D59]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next stage"
                  className="inline-flex h-8 w-8 items-center justify-center border border-[#DFE5EE] bg-white text-[#102D59]"
                >
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
            <h3 className="mt-2 font-serif text-2xl font-medium text-[#102D59]">
              {activeStep.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#3C4B62]">{activeStep.objective}</p>
            <ul className="mt-4 space-y-2 text-sm text-[#3C4B62]">
              {activeStep.activities.map((activity) => (
                <li key={activity} className="flex items-start gap-2.5">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#D6B875]"
                    aria-hidden="true"
                  />
                  <span>{activity}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 border-t border-[#DFE5EE] pt-3 text-xs font-medium text-[#102D59]">
              <span className="text-[#9A7D3A]">Outcome: </span>
              {activeStep.outcome}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
