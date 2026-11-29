import { motion } from 'motion/react';
import { Clock } from 'lucide-react';

interface SessionSegment {
  step: string;
  title: string;
  duration: string;
  notes: string;
}

const sessionSegments: SessionSegment[] = [
  {
    step: '01',
    title: 'Welcome',
    duration: '5 minutes',
    notes:
      'Greet parents and students warmly, introduce the admissions team, and share the goal of the session.',
  },
  {
    step: '02',
    title: 'Programme Overview',
    duration: '10 minutes',
    notes:
      'Walk families through the programme structure, age tracks, daily schedule, and support expectations.',
  },
  {
    step: '03',
    title: 'What Students Will Learn and Build',
    duration: '10 minutes',
    notes:
      'Explain practical class activities, guided milestones, and how student progress is shared with parents.',
  },
  {
    step: '04',
    title: 'Enrollment Steps and Fees',
    duration: '10 minutes',
    notes:
      'Outline the application checklist, placement process, bank transfer steps, and the fee listed in our brochure.',
  },
  {
    step: '05',
    title: 'Questions',
    duration: '10 minutes',
    notes:
      'Answer parent and student questions calmly, confirm contact channels, and share immediate next steps.',
  },
];

export function ParentsInfoSessionSection() {
  return (
    <section
      id="info-session"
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
              One Page Session Agenda
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#0B1B3B] [text-wrap:balance]">
              Parents Info Session Plan
            </h2>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
              Structured 45 minute agenda with 5 clear segments designed to keep
              families informed, reassured, and ready to enroll.
            </p>
          </div>

          <span className="inline-flex items-center gap-2 self-start sm:self-auto rounded-xl bg-[#0B1B3B] text-white px-4 py-2 text-xs sm:text-sm font-bold whitespace-nowrap shrink-0">
            <Clock className="w-4 h-4 text-[#F7A21B]" aria-hidden="true" />
            <span>45 minute session</span>
          </span>
        </motion.div>

        <div className="rounded-3xl bg-white shadow-[0_8px_32px_rgba(11,27,59,0.06)] p-5 sm:p-8 space-y-4">
          {sessionSegments.map((segment) => (
            <div
              key={segment.step}
              className="rounded-2xl bg-[#FAFAF7] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="flex items-start gap-4">
                <span className="font-heading text-sm font-extrabold text-[#0B1B3B] bg-[#F7A21B] rounded-xl px-3 py-1.5 tabular-nums shrink-0">
                  {segment.step}
                </span>

                <div className="space-y-1">
                  <h3 className="font-heading text-base sm:text-lg font-bold text-[#0B1B3B]">
                    {segment.title} ({segment.duration})
                  </h3>
                  <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                    {segment.notes}
                  </p>
                </div>
              </div>

              <span className="self-start sm:self-center text-xs font-bold text-[#0B1B3B] bg-white px-3.5 py-2 rounded-xl shadow-[0_2px_8px_rgba(11,27,59,0.05)] whitespace-nowrap shrink-0 tabular-nums">
                {segment.duration}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
