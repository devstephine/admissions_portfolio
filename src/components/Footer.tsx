import { Download } from 'lucide-react';
import { CV_DOWNLOAD_FILENAME, CV_PDF_PATH, triggerCvDownload } from './Navbar';

export function Footer() {
  const handleDownloadClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    void triggerCvDownload();
  };

  return (
    <footer className="py-12 sm:py-16 px-4 sm:px-6 bg-[#0B1B3B] text-white mt-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <p className="font-heading text-base sm:text-lg font-bold">
            Nwaekelumma Stephanie Chiagoziem .C
          </p>
          <p className="text-xs sm:text-sm text-[#E2E8F0] leading-relaxed">
            <span>Abuja, Nigeria</span>
            <span className="mx-2 text-[#64748B]" aria-hidden="true">|</span>
            <a
              href="tel:+2348113941267"
              className="hover:text-[#F7A21B] transition-colors tabular-nums"
            >
              +2348113941267
            </a>
            <span className="mx-2 text-[#64748B]" aria-hidden="true">|</span>
            <a
              href="mailto:nwaekelummas@gmail.com"
              className="hover:text-[#F7A21B] transition-colors"
            >
              nwaekelummas@gmail.com
            </a>
          </p>
          <p className="text-xs text-[#94A3B8]">
            Prepared for the Admissions and Enrollment Officer role at Nexentrix
            Group Ltd. All data displayed on this page is sample data.
          </p>
        </div>

        <a
          href={CV_PDF_PATH}
          download={CV_DOWNLOAD_FILENAME}
          onClick={handleDownloadClick}
          className="inline-flex items-center justify-center gap-2.5 px-6 py-3 text-sm font-bold rounded-xl bg-[#F7A21B] text-[#0B1B3B] hover:bg-[#E5920D] active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <Download className="w-4 h-4" aria-hidden="true" />
          <span>Download CV (PDF)</span>
        </a>
      </div>
    </footer>
  );
}
