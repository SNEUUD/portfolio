import { profile, skillsByCategory, timeline } from "@/lib/content";
import { siteUrl } from "@/lib/site";

// Données structurées schema.org (JSON-LD) : décrivent la page aux moteurs de
// recherche comme le profil d'une personne. Construites depuis lib/content.ts.
// À valider avec https://search.google.com/test/rich-results après déploiement.

const currentJob = timeline.find((entry) => entry.work)?.work;

// Établissements du parcours (les textes de la frise ne sont pas structurés).
const schools = ["CESI", "ITM Graduate School", "Saint Charles Sainte Croix"];

const person = {
  "@type": "Person",
  "@id": `${siteUrl}/#person`,
  name: profile.full_name,
  jobTitle: "Développeur Full-Stack",
  description: profile.bio,
  url: siteUrl,
  image: `${siteUrl}${profile.avatar_url}`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Le Mans",
    addressRegion: "Sarthe",
    addressCountry: "FR",
  },
  sameAs: [profile.github_url, profile.linkedin_url, profile.forgejo_url],
  knowsAbout: skillsByCategory.flatMap(({ skills }) => skills),
  knowsLanguage: ["fr", "en"],
  alumniOf: schools.map((name) => ({ "@type": "EducationalOrganization", name })),
  ...(currentJob && {
    worksFor: {
      "@type": "Organization",
      name: currentJob.company,
      url: currentJob.companyUrl,
    },
  }),
};

export const profilePageJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: siteUrl,
  inLanguage: "fr-FR",
  mainEntity: person,
};

// `<` est échappé pour qu'aucune valeur ne puisse fermer la balise <script>.
export function serializeJsonLd(data: object) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
