import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { Clock } from 'lucide-react';

type EnrollmentStage =
  | 'Enquiry'
  | 'Info Sent'
  | 'Applied'
  | 'Documents Received'
  | 'Placement'
  | 'Payment Confirmed'
  | 'Enrolled';

interface ApplicantRow {
  applicantId: string;
  programme: string;
  stage: EnrollmentStage;
  lastContact: string;
  nextStep: string;
  daysSinceContact: number;
}

const stages: EnrollmentStage[] = [
  'Enquiry',
  'Info Sent',
  'Applied',
  'Documents Received',
  'Placement',
  'Payment Confirmed',
  'Enrolled',
];

const sampleApplicants: ApplicantRow[] = [
  {
    applicantId: 'APP1001',
    programme: 'Coding Track (Ages 8 to 13)',
    stage: 'Enquiry',
    lastContact: '4 days ago',
    nextStep: 'Send brochure and schedule overview',
    daysSinceContact: 4,
  },
  {
    applicantId: 'APP1002',
    programme: 'Cybersecurity Track (Ages 14 to Adult)',
    stage: 'Enquiry',
    lastContact: '1 day ago',
    nextStep: 'Reply to initial WhatsApp enquiry',
    daysSinceContact: 1,
  },
  {
    applicantId: 'APP1003',
    programme: 'Coding Track (Ages 8 to 13)',
    stage: 'Info Sent',
    lastContact: '5 days ago',
    nextStep: 'Send gentle follow up message',
    daysSinceContact: 5,
  },
  {
    applicantId: 'APP1004',
    programme: 'Coding and Cybersecurity Track',
    stage: 'Info Sent',
    lastContact: '2 days ago',
    nextStep: 'Invite family to parents info session',
    daysSinceContact: 2,
  },
  {
    applicantId: 'APP1005',
    programme: 'Cybersecurity Track (Ages 14 to Adult)',
    stage: 'Applied',
    lastContact: '6 days ago',
    nextStep: 'Request pending checklist documents',
    daysSinceContact: 6,
  },
  {
    applicantId: 'APP1006',
    programme: 'Coding Track (Ages 8 to 13)',
    stage: 'Applied',
    lastContact: '2 days ago',
    nextStep: 'Confirm application form review',
    daysSinceContact: 2,
  },
  {
    applicantId: 'APP1007',
    programme: 'Coding and Cybersecurity Track',
    stage: 'Documents Received',
    lastContact: '4 days ago',
    nextStep: 'Verify ID and send placement invitation',
    daysSinceContact: 4,
  },
  {
    applicantId: 'APP1008',
    programme: 'Coding Track (Ages 8 to 13)',
    stage: 'Documents Received',
    lastContact: '1 day ago',
    nextStep: 'Complete 8 point application check',
    daysSinceContact: 1,
  },
  {
    applicantId: 'APP1009',
    programme: 'Cybersecurity Track (Ages 14 to Adult)',
    stage: 'Placement',
    lastContact: '5 days ago',
    nextStep: 'Confirm track assignment and share fee guide',
    daysSinceContact: 5,
  },
  {
    applicantId: 'APP1010',
    programme: 'Coding Track (Ages 8 to 13)',
    stage: 'Placement',
    lastContact: '3 days ago',
    nextStep: 'Confirm placement slot with parent',
    daysSinceContact: 3,
  },
  {
    applicantId: 'APP1011',
    programme: 'Coding and Cybersecurity Track',
    stage: 'Payment Confirmed',
    lastContact: '1 day ago',
    nextStep: 'Issue welcome pack and timetable',
    daysSinceContact: 1,
  },
  {
    applicantId: 'APP1012',
    programme: 'Cybersecurity Track (Ages 14 to Adult)',
    stage: 'Payment Confirmed',
    lastContact: 'Today',
    nextStep: 'Add student record to cohort roster',
    daysSinceContact: 0,
  },
  {
    applicantId: 'APP1013',
    programme: 'Coding Track (Ages 8 to 13)',
    stage: 'Enrolled',
    lastContact: 'Today',
    nextStep: 'Share Day 1 arrival details',
    daysSinceContact: 0,
  },
  {
    applicantId: 'APP1014',
    programme: 'Cybersecurity Track (Ages 14 to Adult)',
    stage: 'Enrolled',
    lastContact: '2 days ago',
    nextStep: 'Confirm orientation attendance',
    daysSinceContact: 2,
  },
  {
    applicantId: 'APP1015',
    programme: 'Coding and Cybersecurity Track',
    stage: 'Enrolled',
    lastContact: '1 day ago',
    nextStep: 'Complete onboarding welcome call',
    daysSinceContact: 1,
  },
];

export function EnrollmentTrackerSection() {
  const [selectedStage, setSelectedStage] = useState<EnrollmentStage | 'All'>('All');

  const stageCounts = useMemo(() => {
    const counts: Record<EnrollmentStage, number> = {
      Enquiry: 0,
      'Info Sent': 0,
      Applied: 0,
      'Documents Received': 0,
      Placement: 0,
      'Payment Confirmed': 0,
      Enrolled: 0,
    };

    for (const row of sampleApplicants) {
      counts[row.stage] += 1;
    }

    return counts;
  }, []);

  const visibleRows = useMemo(() => {
    if (selectedStage === 'All') return sampleApplicants;
    return sampleApplicants.filter((row) => row.stage === selectedStage);
  }, [selectedStage]);

  return (
    <section
      id="enrollment-tracker"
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
              Sample Data | 7 Stage Pipeline
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#0B1B3B]">
              Enrollment Tracker
            </h2>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
              Live stage counts computed directly from the 15 sample applicant
              records below. Any applicant with more than 3 days since contact
              displays a Follow up due badge.
            </p>
          </div>

          <span className="inline-flex items-center self-start sm:self-auto rounded-xl bg-[#0B1B3B] text-white px-4 py-2 text-xs font-bold">
            Sample Data
          </span>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
          {stages.map((stage) => {
            const isActive = selectedStage === stage;
            return (
              <button
                key={stage}
                type="button"
                onClick={() =>
                  setSelectedStage((prev) => (prev === stage ? 'All' : stage))
                }
                className={`text-left rounded-2xl p-4 transition-all duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F7A21B] ${
                  isActive
                    ? 'bg-[#0B1B3B] text-white shadow-[0_8px_24px_rgba(11,27,59,0.16)]'
                    : 'bg-white text-[#0B1B3B] shadow-[0_4px_18px_rgba(11,27,59,0.05)] hover:bg-[#FFFBEB]'
                }`}
              >
                <p
                  className={`font-heading text-2xl font-extrabold tabular-nums mb-1 ${
                    isActive ? 'text-[#F7A21B]' : 'text-[#0B1B3B]'
                  }`}
                >
                  {stageCounts[stage]}
                </p>
                <p
                  className={`text-xs font-semibold leading-snug ${
                    isActive ? 'text-[#E2E8F0]' : 'text-[#475569]'
                  }`}
                >
                  {stage}
                </p>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setSelectedStage('All')}
            aria-pressed={selectedStage === 'All'}
            className={`px-3.5 py-2 text-xs font-semibold rounded-xl transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F7A21B] ${
              selectedStage === 'All'
                ? 'bg-[#F7A21B] text-[#0B1B3B] font-bold'
                : 'bg-white text-[#334155] shadow-[0_2px_10px_rgba(11,27,59,0.05)] hover:bg-[#FFFBEB]'
            }`}
          >
            All Stages
          </button>

          {stages.map((stage) => {
            const isActive = selectedStage === stage;
            return (
              <button
                key={stage}
                type="button"
                onClick={() => setSelectedStage(stage)}
                aria-pressed={isActive}
                className={`px-3.5 py-2 text-xs font-semibold rounded-xl transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F7A21B] ${
                  isActive
                    ? 'bg-[#F7A21B] text-[#0B1B3B] font-bold'
                    : 'bg-white text-[#334155] shadow-[0_2px_10px_rgba(11,27,59,0.05)] hover:bg-[#FFFBEB]'
                }`}
              >
                {stage}
              </button>
            );
          })}
        </div>

        <div className="rounded-3xl bg-white shadow-[0_8px_32px_rgba(11,27,59,0.06)] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[920px]">
              <thead>
                <tr className="bg-[#0B1B3B] text-white text-xs font-semibold">
                  <th scope="col" className="py-4 px-5 whitespace-nowrap">
                    Applicant ID
                  </th>
                  <th scope="col" className="py-4 px-5 whitespace-nowrap">
                    Programme
                  </th>
                  <th scope="col" className="py-4 px-5 whitespace-nowrap">
                    Stage
                  </th>
                  <th scope="col" className="py-4 px-5 whitespace-nowrap">
                    Last Contact
                  </th>
                  <th scope="col" className="py-4 px-5">
                    Next Step
                  </th>
                  <th scope="col" className="py-4 px-5 text-right whitespace-nowrap">
                    Days Since Contact
                  </th>
                </tr>
              </thead>

              <tbody className="text-xs sm:text-sm">
                {visibleRows.map((row, index) => {
                  const followUpDue = row.daysSinceContact > 3;
                  const rowBg = followUpDue
                    ? 'bg-[#FFFBEB]'
                    : index % 2 === 0
                    ? 'bg-white'
                    : 'bg-[#FAFAF7]';

                  return (
                    <tr
                      key={row.applicantId}
                      className={`${rowBg} hover:bg-[#FEF3C7]/45 transition-colors`}
                    >
                      <td className="py-4 px-5 font-bold text-[#0B1B3B] tabular-nums whitespace-nowrap">
                        {row.applicantId}
                      </td>
                      <td className="py-4 px-5 text-[#334155] whitespace-nowrap">
                        {row.programme}
                      </td>
                      <td className="py-4 px-5 font-semibold text-[#0B1B3B] whitespace-nowrap">
                        {row.stage}
                      </td>
                      <td className="py-4 px-5 text-[#475569] whitespace-nowrap">
                        {row.lastContact}
                      </td>
                      <td className="py-4 px-5 text-[#334155]">
                        {row.nextStep}
                      </td>
                      <td className="py-4 px-5 text-right tabular-nums whitespace-nowrap">
                        <div className="inline-flex items-center justify-end gap-2.5">
                          {followUpDue && (
                            <span className="inline-flex items-center gap-1 rounded-lg bg-[#F7A21B] px-2.5 py-1 text-[11px] font-bold text-[#0B1B3B]">
                              <Clock className="w-3 h-3 shrink-0" aria-hidden="true" />
                              <span>Follow up due</span>
                            </span>
                          )}
                          <span className="font-semibold text-[#0B1B3B]">
                            {row.daysSinceContact}{' '}
                            {row.daysSinceContact === 1 ? 'day' : 'days'}
                          </span>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
