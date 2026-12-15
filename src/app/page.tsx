import { Navbar } from "@/components/Navbar";
import { HomeSection } from "@/components/HomeSection";
import { ProjectSection } from "@/components/ProjectSection";
import { AboutSection } from "@/components/AboutSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { ScrollAnimator } from "@/components/ScrollAnimator";
import { getSiteContent } from "@/lib/content";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const content = await getSiteContent();

  return (
    <>
      <ScrollAnimator />
      <Navbar projectName={content.project.projectName} />
      <main>
        <HomeSection project={content.project} />
        <ProjectSection projects={content.projects} />
        <AboutSection members={content.members} />
        <ContactSection />
      </main>
      <Footer projectName={content.project.projectName} />
    </>
  );
}
