import BackToTop from "@/components/layout/BackToTop";
import Footer from "@/components/layout/Footer";
import Navigation from "@/components/layout/Navigation";
import { SECTION_IDS } from "@/config/site";
import About from "@/features/about/About";
import AwardsSection from "@/features/awards/AwardsSection";
import CertificatesSection from "@/features/certificates/CertificatesSection";
import ContactSection from "@/features/contact/ContactSection";
import ContentSection from "@/features/content/ContentSection";
import EducationSection from "@/features/education/EducationSection";
import ExperienceSection from "@/features/experience/ExperienceSection";
import Hero from "@/features/hero/Hero";
import MentorshipSection from "@/features/mentorship/MentorshipSection";
import ProgramsSection from "@/features/programs/ProgramsSection";
import ProjectsSection from "@/features/projects/ProjectsSection";
import SkillsSection from "@/features/skills/SkillsSection";
import SupervisionSection from "@/features/supervision/SupervisionSection";
import TeachingSection from "@/features/teaching/TeachingSection";
import VolunteerSection from "@/features/volunteer/VolunteerSection";
import WorkshopsSection from "@/features/workshops/WorkshopsSection";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useScrollToHash } from "@/hooks/useScrollToHash";

const HomePage = () => {
  const activeSection = useActiveSection(SECTION_IDS);
  useScrollToHash();

  return (
    <div className="min-h-screen">
      <Navigation activeSection={activeSection} />
      <main>
        <Hero />
        <About />
        <ExperienceSection />

        <TeachingSection />
        <MentorshipSection />
        <WorkshopsSection />

        <ProjectsSection />
        <SkillsSection />

        <EducationSection />
        <ProgramsSection />
        <AwardsSection />
        <CertificatesSection />
        <SupervisionSection />
        <VolunteerSection />

        <ContentSection />

        <ContactSection />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
};

export default HomePage;
