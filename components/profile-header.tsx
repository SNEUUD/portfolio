import Image from "next/image";
import { Github, Linkedin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ContactDialog } from "@/components/contact-dialog";
import type { profile as profileContent } from "@/lib/content";

// Logo Forgejo (absent de lucide-react), en monochrome comme les autres icônes.
function ForgejoIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 212 212"
      fill="none"
      stroke="currentColor"
      className={className}
      aria-hidden="true"
    >
      <g transform="translate(6,6)">
        <path d="M58 168 v-98 a50 50 0 0 1 50-50 h20" strokeWidth="25" />
        <path d="M58 168 v-30 a50 50 0 0 1 50-50 h20" strokeWidth="25" />
        <circle cx="142" cy="20" r="18" strokeWidth="15" />
        <circle cx="142" cy="88" r="18" strokeWidth="15" />
        <circle cx="58" cy="180" r="18" strokeWidth="15" />
      </g>
    </svg>
  );
}

const iconLinkClass =
  "text-muted-foreground hover:text-foreground transition-colors";

export function ProfileHeader({ profile }: { profile: typeof profileContent }) {
  return (
    <div>
      <div className="flex items-center gap-5 mb-8">
        {profile?.avatar_url && (
          <Image
            src={profile.avatar_url}
            alt={profile.full_name || "Photo de profil"}
            width={72}
            height={72}
            className="rounded-full object-cover size-16 sm:size-18 shrink-0"
          />
        )}
        <div>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight mb-1">
            {profile?.full_name}
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground">
            {profile?.title}
          </p>
        </div>
      </div>

      <p className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-6 max-w-xl text-justify">
        {profile?.bio}
      </p>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground mb-10">
        {profile?.location && <span>{profile.location}</span>}
        {profile?.languages && <span>{profile.languages}</span>}
        {profile?.availability && (
          <Badge variant="secondary">{profile.availability}</Badge>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 mb-16 sm:mb-20 text-sm">
        <ContactDialog />
        <a
          href={profile?.linkedin_url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          className={iconLinkClass}
        >
          <Linkedin className="size-5" />
        </a>
        <a
          href={profile?.github_url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          className={iconLinkClass}
        >
          <Github className="size-5" />
        </a>
        {profile?.forgejo_url && (
          <a
            href={profile.forgejo_url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Forgejo"
            className={iconLinkClass}
          >
            <ForgejoIcon className="size-5" />
          </a>
        )}
      </div>
    </div>
  );
}
