import {
  profile,
  timeline,
  skillsByCategory,
  featuredProject,
  projects,
  interests,
} from "@/lib/content";
import { ModeToggle } from "@/components/theme-button";
import { Section } from "@/components/section";
import { ProfileHeader } from "@/components/profile-header";
import { ProjectsSection } from "@/components/projects-section";
import { PhotoGallery } from "@/components/photo-gallery";
import { SkillsSection } from "@/components/skills-section";
import { TimelineSection } from "@/components/timeline-section";
import { SiteFooter } from "@/components/site-footer";
import { profilePageJsonLd, serializeJsonLd } from "@/lib/structured-data";

export default function Page() {
  return (
    <div className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(profilePageJsonLd) }}
      />
      <main className="container mx-auto px-4 py-20 sm:py-28 lg:py-32">
        <div className="max-w-3xl mx-auto">
          <ProfileHeader profile={profile} />

          <Section title="Mes projets">
            <ProjectsSection featured={featuredProject} projects={projects} />
          </Section>

          <Section title="Mes compétences">
            <SkillsSection skillsByCategory={skillsByCategory} />
          </Section>

          <Section title="Mon parcours">
            <TimelineSection timelineData={timeline} />
          </Section>

          <Section title="Hors écran">
            <PhotoGallery intro={interests.intro} photos={interests.photos} />
          </Section>

          <SiteFooter fullName={profile?.full_name} email={profile?.email} />
        </div>
      </main>
      <div className="fixed bottom-4 right-4 z-50">
        <ModeToggle />
      </div>
    </div>
  );
}
