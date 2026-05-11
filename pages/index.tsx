import { AboutSection } from "@/components/sections/AboutSection";
import { CertificationsSection } from "@/components/sections/CertificationsSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { EducationOrgSection } from "@/components/sections/EducationOrgSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { HomeSection } from "@/components/sections/HomeSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { Seo } from "@/components/Seo";

export default function HomePage() {
  return (
    <>
      <Seo />
      <HomeSection />
      <AboutSection />
      <ExperienceSection />
      <EducationOrgSection />
      <CertificationsSection />
      <ProjectsSection />
      <ContactSection />
    </>
  );
}
