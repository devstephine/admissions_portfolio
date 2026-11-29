import { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Copy } from 'lucide-react';

interface EnquiryTemplate {
  id: string;
  label: string;
  audience: string;
  reply: string;
}

const enquiryTemplates: EnquiryTemplate[] = [
  {
    id: 'programme-information',
    label: 'Programme Information',
    audience: 'Reply to a parent or student',
    reply:
      'Hello and thank you for reaching out to us today. We are delighted to share that our programme offers practical, guided learning tailored to each student track, with structured sessions and supportive instructor feedback throughout. As your next step, please let us know the student age group and preferred schedule so we can send over our brochure with full track details and guide your application. Please feel free to reply with any questions you may have, as we are always glad to help.',
  },
  {
    id: 'fees-and-payment',
    label: 'Fees and Payment',
    audience: 'Reply to a parent or student',
    reply:
      'Good day and thank you for your interest in joining our upcoming cohort. The programme covers the fee listed in our brochure, and payment is completed smoothly by bank transfer once your place is ready for confirmation. As the next step, please confirm if you would like us to send the brochure and official payment details so you can review everything comfortably. Let us know if you need any further clarification on payment steps or receipts, and we will gladly assist.',
  },
  {
    id: 'documents-needed',
    label: 'Documents Needed',
    audience: 'Reply to a parent or student',
    reply:
      'Hello and thank you for getting in touch with our admissions desk. To keep enrollment simple and well organised, we request the standard documents listed in our application checklist, including the completed application form, passport photograph, valid ID or birth certificate, previous school report, parent contact details, emergency contact, signed consent form, and proof of payment. As your next step, please gather whichever items you have ready and send them through our admissions channel so we can review your file promptly. If you are unsure about any document, please reach out and we will guide you through it.',
  },
  {
    id: 'placement-invitation',
    label: 'Placement Invitation',
    audience: 'Reply to a parent or student',
    reply:
      'Warm greetings and thank you for completing your application with us. We are pleased to invite the student to a brief placement conversation so we can understand their current comfort level and place them in the most suitable learning track. As the next step, please reply with your preferred day and time window from the options shared in our invitation message so we can confirm your slot. Should you need to adjust the timing or ask anything beforehand, please let us know and we will be happy to assist.',
  },
  {
    id: 'follow-up-after-no-reply',
    label: 'Follow Up After No Reply',
    audience: 'Reply to a parent or student',
    reply:
      'Hello and warm greetings from our admissions office. We wanted to check in kindly following the programme information we shared earlier, in case you have had a chance to review it or still have questions on your mind. As a simple next step, please reply whenever it is convenient to let us know if you would like to move forward with the application form or schedule a short call. We are always glad to help with any details you may need.',
  },
  {
    id: 'deadline-reminder',
    label: 'Deadline Reminder',
    audience: 'Reply to a parent or student',
    reply:
      'Good day and thank you for starting your enquiry with us. This is a friendly reminder that registration for the current intake closes on the date stated in our admissions schedule, and completing the remaining steps early helps secure your preferred track. As your next step, please submit any pending documents or complete the fee listed in our brochure before the closing window so we can finalize your enrollment smoothly. Please reach out right away if you need support finishing any part of your application.',
  },
  {
    id: 'late-joiner',
    label: 'Late Joiner',
    audience: 'Reply to a parent or student',
    reply:
      'Hello and thank you very much for reaching out to us. Even though the cohort has already begun, we warmly welcome enquiries from late joiners and can check availability for a guided catch up plan so the student settles in comfortably. As the next step, please share the student background and preferred track so our coordinator can review placement and confirm a catch up schedule before enrollment. Please let us know if you have any questions about joining mid cohort, and we will gladly walk you through the options.',
  },
  {
    id: 'parent-concern',
    label: 'Parent Concern',
    audience: 'Reply to a parent',
    reply:
      'Dear parent, thank you for sharing your concern so openly with us. We completely understand how important it is to feel confident about class support, communication, and student wellbeing before making a decision. As our next step, we would be happy to arrange a short conversation with our admissions team to address each question in detail and walk through how we support every learner day by day. Please let us know how you prefer to connect, and we will be right here to help.',
  },
];

export function EnquiryReplyLibrarySection() {
  const [activeId, setActiveId] = useState<string>(enquiryTemplates[0].id);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const activeTemplate =
    enquiryTemplates.find((item) => item.id === activeId) ?? enquiryTemplates[0];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeTemplate.reply);
      setCopiedId(activeTemplate.id);
      window.setTimeout(() => setCopiedId(null), 2000);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <section
      id="enquiry-library"
      className="py-12 sm:py-16 px-4 sm:px-6"
    >
      <div className="max-w-7xl mx-auto space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-2 max-w-3xl"
        >
          <p className="text-xs sm:text-sm font-semibold text-[#B45309]">
            Parent and Student Communication
          </p>
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#0B1B3B] [text-wrap:balance]">
            Enquiry Reply Library
          </h2>
          <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
            8 warm, structured sample replies written to greet parents and
            students warmly, answer clearly, state the next step, and offer more
            help.
          </p>
        </motion.div>

        <div className="rounded-3xl bg-white shadow-[0_8px_32px_rgba(11,27,59,0.06)] p-5 sm:p-8 space-y-6">
          <div
            role="tablist"
            aria-label="Enquiry reply templates"
            className="flex items-center gap-2 overflow-x-auto pb-2"
          >
            {enquiryTemplates.map((template) => {
              const isSelected = template.id === activeTemplate.id;
              return (
                <button
                  key={template.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveId(template.id)}
                  className={`px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-xl transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F7A21B] ${
                    isSelected
                      ? 'bg-[#0B1B3B] text-white shadow-sm'
                      : 'bg-[#FAFAF7] text-[#334155] hover:bg-[#FEF3C7]/60 hover:text-[#0B1B3B]'
                  }`}
                >
                  {template.label}
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            aria-label={activeTemplate.label}
            className="space-y-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1">
                <h3 className="font-heading text-lg sm:text-xl font-bold text-[#0B1B3B]">
                  {activeTemplate.label}
                </h3>
                <p className="text-xs font-medium text-[#64748B]">
                  {activeTemplate.audience} | Sample Template
                </p>
              </div>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-bold rounded-xl bg-[#F7A21B] text-[#0B1B3B] hover:bg-[#E5920D] active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1B3B] focus-visible:ring-offset-2"
              >
                {copiedId === activeTemplate.id ? (
                  <>
                    <Check className="w-4 h-4 text-[#0B1B3B]" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" aria-hidden="true" />
                    <span>Copy Reply</span>
                  </>
                )}
              </button>
            </div>

            <div className="rounded-2xl bg-[#FAFAF7] p-5 sm:p-7">
              <p className="text-sm sm:text-base leading-relaxed text-[#0B1B3B]">
                {activeTemplate.reply}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
