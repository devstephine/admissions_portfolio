import { useState } from 'react';
import { motion } from 'motion/react';
import { Check, RotateCcw } from 'lucide-react';

const checklistItems = [
  'Completed application form',
  'Passport photograph',
  'Birth certificate or valid ID',
  'Previous school report',
  'Parent or guardian contact details',
  'Emergency contact',
  'Signed consent form',
  'Proof of payment',
];

export function ApplicationChecklistSection() {
  const [checkedIndices, setCheckedIndices] = useState<number[]>([]);

  const toggleItem = (index: number) => {
    setCheckedIndices((prev) =>
      prev.includes(index) ? prev.filter((item) => item !== index) : [...prev, index]
    );
  };

  const handleMarkAll = () => {
    setCheckedIndices(checklistItems.map((_, idx) => idx));
  };

  const handleReset = () => {
    setCheckedIndices([]);
  };

  const readyCount = checkedIndices.length;

  return (
    <section
      id="application-checklist"
      className="py-12 sm:py-16 px-4 sm:px-6"
    >
      <div className="max-w-7xl mx-auto space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4"
        >
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold text-[#B45309]">
              File Readiness Check
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#0B1B3B] [text-wrap:balance]">
              Application Checklist
            </h2>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
              Interactive 8 point verification checklist to confirm every
              applicant file is complete prior to final enrollment.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-xl bg-[#0B1B3B] text-[#F7A21B] px-4 py-2 text-xs sm:text-sm font-bold tabular-nums">
              {readyCount} of 8 ready
            </span>

            <button
              type="button"
              onClick={handleMarkAll}
              className="px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl bg-[#F7A21B] text-[#0B1B3B] hover:bg-[#E5920D] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1B3B]"
            >
              Mark All Ready
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-xl bg-white text-[#475569] shadow-[0_2px_10px_rgba(11,27,59,0.05)] hover:text-[#0B1B3B] hover:bg-[#FEF3C7]/60 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F7A21B]"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset</span>
            </button>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {checklistItems.map((item, index) => {
            const isReady = checkedIndices.includes(index);
            return (
              <button
                key={item}
                type="button"
                role="checkbox"
                aria-checked={isReady}
                onClick={() => toggleItem(index)}
                className={`text-left rounded-2xl p-5 flex items-center gap-4 transition-all duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F7A21B] ${
                  isReady
                    ? 'bg-[#FFFBEB] shadow-[0_6px_22px_rgba(247,162,27,0.16)]'
                    : 'bg-white shadow-[0_4px_20px_rgba(11,27,59,0.05)] hover:bg-[#FFFBEB]/50'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                    isReady
                      ? 'bg-[#F7A21B] text-[#0B1B3B]'
                      : 'bg-[#F1F5F9] text-transparent'
                  }`}
                >
                  <Check className="w-4 h-4 stroke-[2.5]" />
                </span>

                <p className="text-sm sm:text-base font-semibold text-[#0B1B3B]">
                  <span className="tabular-nums text-[#B45309] mr-2">
                    {index + 1}.
                  </span>
                  <span>{item}</span>
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
