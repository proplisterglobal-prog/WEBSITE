import { useState } from 'react';
import { Check, ArrowRight, FileCheck2, Sparkles } from 'lucide-react';
import {
  MANDATE_COMPARISON,
  MANDATE_MODELS,
  MANDATE_SCENARIOS,
  type MandateSelection,
} from '../data/siteContent';
import { Reveal } from './Reveal';

interface MandateModelSectionProps {
  onSelectMandate: (mandate: MandateSelection) => void;
}

export function MandateModelSection({ onSelectMandate }: MandateModelSectionProps) {
  const [activeView, setActiveView] = useState<'overview' | 'comparison'>('overview');
  const [selectedScenarioId, setSelectedScenarioId] = useState<string>(MANDATE_SCENARIOS[0].id);

  const activeScenario =
    MANDATE_SCENARIOS.find((s) => s.id === selectedScenarioId) || MANDATE_SCENARIOS[0];

  return (
    <section id="mandate-model" className="bg-[#102D59] py-20 text-white lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <p className="inline-flex items-center gap-3 text-sm font-semibold text-[#D6B875]">
                <span className="h-px w-8 bg-[#D6B875]" aria-hidden="true" />
                Our Mandate Model
              </p>
              <h2 className="mt-4 font-serif text-3xl leading-[1.15] font-medium text-white sm:text-4xl lg:text-[2.75rem]">
                Two structured partnership models tailored to your project
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/80">
                Proplister Global engages builders and developers through clearly defined sole or
                general mandate agreements—establishing exclusivity, commercial responsibilities,
                and reporting discipline before market activation begins.
              </p>
            </div>

            {/* Interactive View Switcher */}
            <div
              role="tablist"
              aria-label="Mandate presentation view"
              className="inline-flex w-full shrink-0 border border-white/25 bg-[#0B2042]/60 p-1 sm:w-auto"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeView === 'overview'}
                onClick={() => setActiveView('overview')}
                className={`flex-1 px-5 py-2.5 text-sm font-medium transition-colors sm:flex-initial ${
                  activeView === 'overview'
                    ? 'bg-[#D6B875] text-[#102D59] font-semibold'
                    : 'text-white/80 hover:text-white'
                }`}
              >
                Mandate Overview
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeView === 'comparison'}
                onClick={() => setActiveView('comparison')}
                className={`flex-1 px-5 py-2.5 text-sm font-medium transition-colors sm:flex-initial ${
                  activeView === 'comparison'
                    ? 'bg-[#D6B875] text-[#102D59] font-semibold'
                    : 'text-white/80 hover:text-white'
                }`}
              >
                Comparison Matrix
              </button>
            </div>
          </div>
        </Reveal>

        {activeView === 'overview' ? (
          <div className="animate-panel-fade mt-12">
            {/* Interactive "Which Mandate Fits Your Project?" Scenario Selector */}
            <div className="mb-10 border border-white/15 bg-[#0B2042]/60 p-5 sm:p-6">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex items-center gap-2.5 text-sm font-semibold text-[#D6B875]">
                  <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Which mandate fits your project?</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {MANDATE_SCENARIOS.map((scenario) => {
                    const isSelected = scenario.id === selectedScenarioId;
                    return (
                      <button
                        key={scenario.id}
                        type="button"
                        onClick={() => setSelectedScenarioId(scenario.id)}
                        className={`border px-4 py-2 text-xs font-medium transition-colors sm:text-sm ${
                          isSelected
                            ? 'border-[#D6B875] bg-[#D6B875] font-semibold text-[#102D59]'
                            : 'border-white/25 bg-transparent text-white/85 hover:border-[#D6B875]/70 hover:text-white'
                        }`}
                      >
                        {scenario.label}
                      </button>
                    );
                  })}
                </div>
              </div>
              <p className="mt-4 border-t border-white/10 pt-4 text-sm leading-relaxed text-white/85">
                <span className="font-semibold text-[#E3CB96]">
                  Recommended for “{activeScenario.question}”:{' '}
                </span>
                {activeScenario.rationale}
              </p>
            </div>

            {/* Two distinct mandate panels */}
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
              {MANDATE_MODELS.map((model) => {
                const isSole = model.id === 'sole';
                const isRecommended = activeScenario.recommended === model.id;
                return (
                  <article
                    key={model.id}
                    className={`flex flex-col border p-8 transition-all duration-300 sm:p-10 ${
                      isRecommended
                        ? 'border-[#D6B875] bg-[#173B70] shadow-[0_14px_40px_-20px_rgba(0,0,0,0.55)]'
                        : 'border-white/20 bg-[#0B2042]/75 hover:border-white/40'
                    }`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3 border-b border-white/15 pb-6">
                      <div>
                        <p
                          className={`text-sm font-semibold ${
                            isRecommended ? 'text-[#E3CB96]' : 'text-white/75'
                          }`}
                        >
                          {model.exclusivityLabel}
                        </p>
                        <h3 className="mt-2 font-serif text-3xl font-medium text-white">
                          {model.title}
                        </h3>
                      </div>
                      {isRecommended && (
                        <span className="border border-[#D6B875] bg-[#D6B875]/15 px-3 py-1 text-xs font-semibold text-[#E3CB96]">
                          Recommended Fit
                        </span>
                      )}
                    </div>

                    <p className="mt-5 text-sm font-medium text-[#E3CB96]">{model.subtitle}</p>
                    <p className="mt-4 text-sm leading-relaxed text-white/85 sm:text-base">
                      {model.summary}
                    </p>

                    <div className="mt-8 flex-1">
                      <p className="text-sm font-semibold text-white">Core Responsibilities</p>
                      <ul className="mt-4 space-y-3">
                        {model.responsibilities.map((item) => (
                          <li key={item} className="flex items-start gap-3 text-sm text-white/85">
                            <Check
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#D6B875]"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-8 border-t border-white/15 pt-6">
                      <p className="text-xs font-semibold tracking-[0.06em] text-[#D6B875]">
                        Best suited for
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-white/80">
                        {model.developerFit}
                      </p>
                      <button
                        type="button"
                        onClick={() => onSelectMandate(model.title)}
                        className={`mt-6 inline-flex w-full items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold transition-colors sm:w-auto ${
                          isRecommended
                            ? 'border border-[#D6B875] bg-[#D6B875] text-[#102D59] hover:bg-[#E3CB96]'
                            : 'border border-[#D6B875]/75 bg-transparent text-[#E3CB96] hover:bg-[#D6B875] hover:text-[#102D59]'
                        }`}
                      >
                        Discuss {isSole ? 'Sole Mandate' : 'General Mandate'}
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        ) : (
          /* Interactive Comparison Matrix tab */
          <div className="animate-panel-fade mt-12 border border-white/15 bg-[#0B2042]/80">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 px-6 py-5 sm:px-8">
              <h3 className="font-serif text-2xl font-medium text-white">
                Sole Mandate vs. General Mandate — At a Glance
              </h3>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => onSelectMandate('Sole Mandate Partnership')}
                  className="border border-[#D6B875] bg-[#D6B875] px-4 py-2 text-xs font-semibold text-[#102D59] transition-colors hover:bg-[#E3CB96]"
                >
                  Choose Sole
                </button>
                <button
                  type="button"
                  onClick={() => onSelectMandate('General Mandate Partnership')}
                  className="border border-[#D6B875]/75 px-4 py-2 text-xs font-semibold text-[#E3CB96] transition-colors hover:bg-[#D6B875] hover:text-[#102D59]"
                >
                  Choose General
                </button>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-white/15 bg-[#173B70]/70 text-sm text-[#E3CB96]">
                    <th className="w-[24%] px-6 py-4 font-semibold sm:px-8">Dimension</th>
                    <th className="w-[38%] px-6 py-4 font-semibold">Sole Mandate Partnership</th>
                    <th className="w-[38%] px-6 py-4 font-semibold sm:px-8">
                      General Mandate Partnership
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10 text-sm">
                  {MANDATE_COMPARISON.map((row) => (
                    <tr
                      key={row.dimension}
                      className="align-top transition-colors hover:bg-white/[0.03]"
                    >
                      <td className="px-6 py-4 font-medium text-white sm:px-8">{row.dimension}</td>
                      <td className="px-6 py-4 leading-relaxed text-white/85">{row.sole}</td>
                      <td className="px-6 py-4 leading-relaxed text-white/80 sm:px-8">
                        {row.general}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Mandate governance disclaimer */}
        <div className="mt-8 flex items-start gap-3 border border-[#D6B875]/35 bg-[#0B2042]/65 px-5 py-4 text-sm text-white/82">
          <FileCheck2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D6B875]" aria-hidden="true" />
          <p className="leading-relaxed">
            Commercial terms are tailored to project scale, inventory mix, and scope of execution
            following formal evaluation. Proplister Global never claims exclusive representation of
            any development without a duly executed mandate agreement.
          </p>
        </div>
      </div>
    </section>
  );
}
