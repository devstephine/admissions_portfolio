import { motion } from 'motion/react';
import { ArrowDownRight, Download, Info, Mail, MapPin, Phone } from 'lucide-react';
import { CV_DOWNLOAD_FILENAME, CV_PDF_PATH, triggerCvDownload } from './Navbar';

const factCards = [
  {
    number: '8',
    label: '8 enquiry reply templates',
  },
  {
    number: '7',
    label: '7 stage enrollment tracker',
  },
  {
    number: '15',
    label: '15 sample applicants tracked',
  },
  {
    number: '8',
    label: '8 point application checklist',
  },
];

export function HeroSection() {
  const handleDownloadClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    void triggerCvDownload();
  };

  const scrollToEnquiries = () => {
    const el = document.getElementById('enquiry-library');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="top" className="pt-8 pb-12 sm:pt-12 sm:pb-16 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-2xl bg-[#FFFBEB] px-5 py-4 shadow-[0_4px_18px_rgba(11,27,59,0.04)] flex items-start sm:items-center gap-3"
        >
          <Info className="w-5 h-5 text-[#B45309] shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
          <p className="text-xs sm:text-sm font-medium text-[#0B1B3B] leading-relaxed">
            Sample Data Notice: Everything on this page is sample data created to
            demonstrate admissions and enrollment skills.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-3xl bg-white shadow-[0_10px_40px_rgba(11,27,59,0.06)] p-6 sm:p-10 lg:p-12"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-8 space-y-5">
              <p className="text-xs sm:text-sm font-semibold text-[#B45309]">
                Prepared for the Admissions and Enrollment Officer role at Nexentrix Group Ltd
              </p>

              <h1 className="font-heading text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.12] tracking-tight text-[#0B1B3B] [text-wrap:balance]">
                Nwaekelumma Stephanie Chiagoziem .C
              </h1>

              <p className="font-heading text-lg sm:text-xl font-semibold text-[#1E3A6E]">
                Admissions and Enrollment Officer
              </p>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 text-sm text-[#334155]">
                <span className="inline-flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#F7A21B] shrink-0" aria-hidden="true" />
                  <span>Abuja, Nigeria</span>
                </span>
                <a
                  href="tel:+2348113941267"
                  className="inline-flex items-center gap-2 hover:text-[#0B1B3B] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#F7A21B] shrink-0" aria-hidden="true" />
                  <span className="tabular-nums">+2348113941267</span>
                </a>
                <a
                  href="mailto:nwaekelummas@gmail.com"
                  className="inline-flex items-center gap-2 hover:text-[#0B1B3B] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#F7A21B] shrink-0" aria-hidden="true" />
                  <span>nwaekelummas@gmail.com</span>
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <a
                  href={CV_PDF_PATH}
                  download={CV_DOWNLOAD_FILENAME}
                  onClick={handleDownloadClick}
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-bold rounded-xl bg-[#F7A21B] text-[#0B1B3B] hover:bg-[#E5920D] active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 shadow-[0_6px_20px_rgba(247,162,27,0.28)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1B3B] focus-visible:ring-offset-2"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>Download CV (PDF)</span>
                </a>

                <button
                  type="button"
                  onClick={scrollToEnquiries}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold rounded-xl bg-[#0B1B3B] text-white hover:bg-[#173063] active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F7A21B] focus-visible:ring-offset-2"
                >
                  <span>Explore Admissions Kit</span>
                  <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-4">
              <div className="rounded-2xl bg-[#0B1B3B] text-white p-6 sm:p-7 space-y-4">
                <p className="text-xs font-semibold text-[#F7A21B]">
                  Admissions Focus
                </p>
                <p className="font-heading text-lg font-bold leading-snug">
                  Warm family communication, organised records, and clear follow up
                </p>
                <p className="text-xs sm:text-sm leading-relaxed text-[#CBD5E1]">
                  Built to demonstrate parent and student enquiry handling,
                  stage by stage applicant tracking, application readiness checks,
                  and parent session planning.
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {factCards.map((card) => (
            <div
              key={card.label}
              className="rounded-2xl bg-white p-6 shadow-[0_4px_20px_rgba(11,27,59,0.05)] flex flex-col justify-between gap-3"
            >
              <span className="font-heading text-3xl font-extrabold text-[#F7A21B] tabular-nums">
                {card.number}
              </span>
              <p className="text-sm font-semibold text-[#0B1B3B] leading-snug">
                {card.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
