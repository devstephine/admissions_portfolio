import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { EnquiryReplyLibrarySection } from './components/EnquiryReplyLibrarySection';
import { EnrollmentTrackerSection } from './components/EnrollmentTrackerSection';
import { ApplicationChecklistSection } from './components/ApplicationChecklistSection';
import { ParentsInfoSessionSection } from './components/ParentsInfoSessionSection';
import { BackgroundSection } from './components/BackgroundSection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FAFAF7] text-[#0B1B3B] flex flex-col">
        <Navbar />

        <main className="flex-1 space-y-4">
          <HeroSection />
          <EnquiryReplyLibrarySection />
          <EnrollmentTrackerSection />
          <ApplicationChecklistSection />
          <ParentsInfoSessionSection />
          <BackgroundSection />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
