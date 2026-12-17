import {
  profile,
  timeline,
  skillsByCategory,
  featuredProject,
  projects,
  interests,
} from "@/lib/content";
import { Section } from "@/components/section";
import { Hero } from "@/components/hero";
import { SiteRail } from "@/components/site-rail";
import { IrisOverlay } from "@/components/iris-link";
import { Preloader } from "@/components/preloader";
import { CustomCursor } from "@/components/custom-cursor";
import { ProjectsSection } from "@/components/projects-section";
import { PhotoGallery } from "@/components/photo-gallery";
import { SkillsSection } from "@/components/skills-section";
import { TimelineSection } from "@/components/timeline-section";
import { ContactSection } from "@/components/contact-section";
import { SiteFooter } from "@/components/site-footer";
import { profilePageJsonLd, serializeJsonLd } from "@/lib/structured-data";

export default function Page() {
  const initial = profile.full_name.charAt(0);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(profilePageJsonLd) }}
      />
      <Preloader initial={initial} />
      <SiteRail initial={initial} />
      <main className="pb-16 md:pb-0 md:pl-[var(--rail-w)]">
        <div className="mx-auto max-w-6xl px-5 sm:px-10 lg:px-16">
          <Hero profile={profile} />

          <Section id="projets" eyebrow="Projets" title="Ce que je conçois, du code au serveur.">
            <ProjectsSection featured={featuredProject} projects={projects} />
          </Section>

          <Section id="competences" eyebrow="Compétences" title="Les outils de mon quotidien.">
            <SkillsSection skillsByCategory={skillsByCategory} />
          </Section>

          <Section id="parcours" eyebrow="Parcours" title="Entre l'école et l'entreprise.">
            <TimelineSection timelineData={timeline} />
          </Section>

          <Section id="hors-ecran" eyebrow="Hors écran" title="Automobile, endurance et photographie.">
            <PhotoGallery intro={interests.intro} photos={interests.photos} />
          </Section>

          <Section id="contact" eyebrow="Contact" title="Une idée, une question ? Écrivez-moi.">
            <ContactSection profile={profile} />
          </Section>

          <SiteFooter fullName={profile?.full_name} email={profile?.email} />
        </div>
      </main>
      <IrisOverlay />
      <CustomCursor />
    </>
  );
}
