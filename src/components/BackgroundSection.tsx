import { motion } from 'motion/react';
import { Briefcase, GraduationCap, NotebookPen } from 'lucide-react';

export function BackgroundSection() {
  return (
    <section id="background" className="py-12 sm:py-16 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-2 max-w-2xl"
        >
          <p className="text-xs sm:text-sm font-semibold text-[#B45309]">
            Experience &amp; Academic Credentials
          </p>
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#0B1B3B]">
            Background
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-3xl bg-white p-6 sm:p-8 shadow-[0_6px_28px_rgba(11,27,59,0.06)] flex flex-col justify-between gap-5"
          >
            <div className="space-y-4">
              <div className="w-11 h-11 rounded-2xl bg-[#FFFBEB] text-[#B45309] flex items-center justify-center">
                <Briefcase className="w-5 h-5" aria-hidden="true" />
              </div>

              <div className="space-y-1.5">
                <p className="text-xs font-semibold text-[#B45309]">
                  Programme Operations
                </p>
                <h3 className="font-heading text-lg sm:text-xl font-bold text-[#0B1B3B] leading-snug">
                  Aegis Academy
                </h3>
              </div>

              <p className="text-sm leading-relaxed text-[#475569]">
                Launched a 4 week, in person coding and cybersecurity programme
                at EFAB Estate, Lokogoma, Abuja on August 1, 2026. Handled
                enquiries, enrollment, payments by bank transfer and student
                records, and placed students into 2 age tracks (ages 8 to 13,
                and ages 14 to adult).
              </p>
            </div>

            <p className="text-xs font-semibold text-[#64748B]">
              EFAB Estate, Lokogoma, Abuja | August 1, 2026
            </p>
          </motion.article>

          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-3xl bg-white p-6 sm:p-8 shadow-[0_6px_28px_rgba(11,27,59,0.06)] flex flex-col justify-between gap-5"
          >
            <div className="space-y-4">
              <div className="w-11 h-11 rounded-2xl bg-[#FAFAF7] text-[#0B1B3B] flex items-center justify-center">
                <NotebookPen className="w-5 h-5" aria-hidden="true" />
              </div>

              <div className="space-y-1.5">
                <p className="text-xs font-semibold text-[#B45309]">
                  Volunteer Experience
                </p>
                <h3 className="font-heading text-lg sm:text-xl font-bold text-[#0B1B3B] leading-snug">
                  Volunteer Note Taker, Content Team Support, DevFest Abuja 2026
                  (GDG Abuja)
                </h3>
              </div>

              <p className="text-sm leading-relaxed text-[#475569]">
                Took live notes at a 2 day technical event, writing 2 to 4 key
                points per speaker for the content team.
              </p>
            </div>

            <p className="text-xs font-semibold text-[#64748B]">
              DevFest Abuja 2026 | GDG Abuja
            </p>
          </motion.article>

          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-3xl bg-white p-6 sm:p-8 shadow-[0_6px_28px_rgba(11,27,59,0.06)] flex flex-col justify-between gap-5"
          >
            <div className="space-y-4">
              <div className="w-11 h-11 rounded-2xl bg-[#FFFBEB] text-[#B45309] flex items-center justify-center">
                <GraduationCap className="w-5 h-5" aria-hidden="true" />
              </div>

              <div className="space-y-1.5">
                <p className="text-xs font-semibold text-[#B45309]">
                  Education
                </p>
                <h3 className="font-heading text-lg sm:text-xl font-bold text-[#0B1B3B] leading-snug">
                  B.Sc. Computer Science
                </h3>
              </div>

              <p className="text-sm leading-relaxed text-[#475569]">
                Baze University, Abuja
              </p>
            </div>

            <p className="text-xs font-semibold text-[#64748B]">
              Graduating 2026
            </p>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
