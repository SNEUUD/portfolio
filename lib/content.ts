import staylowPreview from "@/public/projects/staylow.jpg";

export const profile = {
  full_name: "Christopher Crépin",
  title: "Développeur Full-Stack — Freelance",
  // Seconde ligne du grand titre d'accueil, en italique doré.
  tagline: "Du front à l'infrastructure.",
  availability: "Disponible pour missions",
  languages: "Anglais B1",
  bio: "Développeur full-stack en Mastère architecture & applications logicielles. Je conçois et développe des applications web de bout en bout, du front jusqu'à l'infrastructure. Je suis disponible pour des missions freelance en développement web full-stack.",
  email: "christopher.crepin.72000@gmail.com",
  location: "Le Mans (72), France",
  avatar_url: "/photos/avatar.jpg",
  github_url: "https://github.com/SNEUUD",
  linkedin_url: "https://www.linkedin.com/in/christopher-cr%C3%A9pin/",
  forgejo_url: "https://forgejo.development.staylow.fr/sneuud",
};

// `work` : poste occupé en entreprise pendant une formation en alternance.
export const timeline = [
  {
    date: "2025 - en cours",
    title: "Mastère — Manager en architecture & applications logicielles des SI (BAC+5)",
    content:
      "CESI en alternance - Le Mans. Spécialité : Manager en architecture & applications logicielles des SI : méthodes et outils de gestion de projets approfondis.",
    work: {
      company: "KLOCEL",
      companyUrl: "https://www.klocel.com",
      role: "Chef de projet",
      summary:
        "Pilotage des projets d'adaptation de CELLA, le WMS (logiciel de gestion d'entrepôt) édité par KLOCEL, aux flux logistiques de ses clients.",
      highlights: [
        "Qualification des demandes clients et analyse de leurs besoins",
        "Définition des adaptations de CELLA à leurs flux et suivi de leur réalisation",
        "Accompagnement du client jusqu'à la mise en production",
        "Interface entre les clients et l'équipe technique tout au long du projet",
      ],
      tech: [] as string[],
    },
  },
  {
    date: "2024 - 2025",
    title: "Bachelor Concepteur Développeur d'Applications (BAC+3)",
    content:
      "CESI en alternance - Le Mans. Spécialités Concepteur Développeur d'Applications : développement d'applications web et logicielles, bases de données, méthodes de gestion de projet.",
    work: {
      company: "KLOCEL",
      companyUrl: "https://www.klocel.com",
      role: "Développeur analyste",
      summary:
        "Intégration de l'authentification unique (SSO) dans CELLA, le WMS (logiciel de gestion d'entrepôt) édité par KLOCEL, développé en Next.js et Python.",
      highlights: [
        "Analyse du fonctionnement de l'authentification existante",
        "Mise en place de la connexion SSO OpenID Connect : les utilisateurs se connectent à CELLA avec le compte de leur entreprise",
        "Tests et mise en production de l'intégration",
      ],
      tech: ["Next.js", "TypeScript", "Python", "GraphQL", "OpenID Connect"],
    },
  },
  {
    date: "2023 - 2024",
    title: "Bachelor Journalisme Automobile",
    content:
      "ITM Graduate School - Le Mans. Écriture journalistique et culture automobile.",
  },
  {
    date: "2021 - 2023",
    title: "BTS SIO — SLAM (BAC+2)",
    content:
      "Saint Charles Sainte Croix - Le Mans. Spécialités Solutions Logicielles et Applications Métiers : développement, bases de données.",
  },
  {
    date: "2018 - 2021",
    title: "Baccalauréat Général — Mathématiques, NSI",
    content:
      "Saint Charles Sainte Croix - Le Mans. Spécialités Mathématiques et Numérique et Sciences Informatiques (NSI).",
  },
];

export const skillsByCategory = [
  {
    category: "Front-end",
    skills: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind"],
  },
  {
    category: "Back-end",
    skills: [
      "Node.js",
      "PHP",
      "Python",
      "Prisma",
      "GraphQL",
      "PostgreSQL",
      "SQL",
    ],
  },
  {
    category: "Infra & DevOps",
    skills: ["Docker", "Coolify", "Linux", "CI/CD", "Git", "Forgejo"],
  },
];

// Projet phare, présenté dans une carte dédiée en tête de la section « Mes projets ».
export const featuredProject = {
  name: "Staylow",
  tagline: "La carte des événements automobiles en France",
  status: "En bêta publique",
  role: "Projet personnel — conception, développement & infrastructure",
  description:
    "Plateforme web full-stack qui rassemble les événements automobiles en France : rassemblements, expositions, bourses d'échange, balades et compétitions. Les passionnés trouvent les rendez-vous près de chez eux et y inscrivent leur voiture ; les clubs, associations et entreprises publient et gèrent leurs événements.",
  features: [
    "Carte interactive synchronisée avec la liste, filtres par catégorie et par date, recherche « Autour de moi »",
    "Inscription des participants avec leur véhicule, validées par l'organisateur",
    "Espace organisations : vérification SIRET / RNA, gestion d'équipe, événements ponctuels ou récurrents",
    "Rattachement d'un événement existant à son organisation",
    "Pages par région et par catégorie pour le référencement",
  ],
  tech: [
    "Next.js",
    "TypeScript",
    "Prisma",
    "PostgreSQL",
    "Docker",
    "Coolify",
  ],
  links: [{ label: "Voir le site", href: "https://events.staylow.fr" }],
  // Capture du site, affichée dans un cadre de navigateur. Pour la mettre à jour,
  // remplacer public/projects/staylow.jpg (import statique : l'URL change avec
  // le contenu, aucun cache ne sert l'ancienne version).
  preview: {
    src: staylowPreview,
    alt: "Page d'accueil de Staylow : carte des événements automobiles, filtres et liste des événements à venir",
    url: "events.staylow.fr",
  },
};

export const projects = [
  {
    name: "s3-drive",
    category: "CLI Linux",
    tagline: "Synchroniser un dossier local avec un bucket S3",
    description:
      "CLI Linux pour synchroniser un dossier local avec un bucket S3 compatible (AWS S3, MinIO, Scaleway, Cloudflare R2, Garage…) : push, pull et synchronisation bidirectionnelle, simulation (dry-run), gestion des conflits et fichier d'exclusions.",
    tech: ["Python", "boto3", "Forgejo Actions", "Debian"],
    role: "Projet personnel — distribué en paquet .deb",
    link: "https://forgejo.development.staylow.fr/sneuud/s3-drive",
    linkLabel: "Voir le code",
  },
  {
    name: "sysmon",
    category: "CLI Linux",
    tagline: "Suivre les métriques système depuis le terminal",
    description:
      "CLI Linux minimaliste, sans dépendance externe, pour suivre les métriques système (CPU, charge, RAM, swap, disque, réseau) en instantané, en continu ou en JSON. Publié via le registre Debian de Forgejo par une CI déclenchée sur tag.",
    tech: ["Python", "Shell", "Forgejo Actions", "Debian"],
    role: "Projet personnel — distribué en paquet .deb",
    link: "https://forgejo.development.staylow.fr/sneuud/sys-monitoring",
    linkLabel: "Voir le code",
  },
];

// Section « Hors écran » — ce qui m'anime en dehors du développement.
export const interests = {
  intro:
    "En dehors du code, il y a surtout trois choses : l'automobile, la course et la photo. L'automobile d'abord, une culture que je suis depuis longtemps, notamment avec Staylow, ma plateforme sur les événements automobiles. La course ensuite, avec les 24 Heures du Mans et plus largement l'endurance, qui me passionne. La photographie enfin, plus récente, une façon de mettre cette passion en images.",
  // Déposez vos images dans public/photos/ puis renseignez `src` (ex. "/photos/le-mans.jpg").
  // Tant que `src` est vide, une vignette légendée s'affiche à la place.
  photos: [
    { src: "/photos/photo1-web.jpg", caption: "Porsche 911 GT2, circuit des 24 Heures du Mans" },
    { src: "/photos/photo2-web.jpg", caption: "Une autre 911, circuit des 24 Heures du Mans" },
    { src: "/photos/photo3-web.jpg", caption: "McLaren F1 GTR « Lark », circuit des 24 Heures du Mans" },
  ] as { src: string | null; caption: string }[],
};
