import { AboutSection } from "@/components/sections/AboutSection";
import { ActivitiesSection } from "@/components/sections/ActivitiesSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { HomeSection } from "@/components/sections/HomeSection";
import { Seo } from "@/components/Seo";

export default function HomePage() {
  return (
    <>
      <Seo />
      <HomeSection />
      <AboutSection />
      <ExperienceSection />
      <ActivitiesSection />
      <ContactSection />
    </>
  );
}
