import Image from "next/image";
import { ArrowDown, Github, Linkedin } from "lucide-react";
import { IrisLink } from "@/components/iris-link";
import { Reveal } from "@/components/reveal";
import { ForgejoIcon } from "@/components/forgejo-icon";
import { iconCircle, monoLabel, pillGhost, pillSolid } from "@/lib/styles";
import type { profile as profileContent } from "@/lib/content";

// Les apparitions démarrent quand l'écran de chargement s'efface.
const START = 900;

export function Hero({ profile }: { profile: typeof profileContent }) {
  const socials = [
    { href: profile.linkedin_url, label: "LinkedIn", icon: Linkedin },
    { href: profile.github_url, label: "GitHub", icon: Github },
    { href: profile.forgejo_url, label: "Forgejo", icon: ForgejoIcon },
  ].filter((s) => s.href);

  return (
    <section
      id="accueil"
      tabIndex={-1}
      className="flex min-h-svh items-center py-20 outline-none"
    >
      <div className="grid w-full items-center gap-12 lg:grid-cols-[1fr_auto] lg:gap-16">
        <div>
          <Reveal delay={START}>
            {profile.avatar_url && (
              <Image
                src={profile.avatar_url}
                alt={profile.full_name}
                width={72}
                height={72}
                priority
                className="mb-8 size-16 rounded-full border border-border-strong object-cover lg:hidden"
              />
            )}
            <p className={`${monoLabel} flex items-center gap-2.5 text-muted-foreground`}>
              <span className="size-2 rounded-full bg-emerald shadow-[0_0_0_4px] shadow-emerald/20" />
              {profile.title}
            </p>
          </Reveal>

          <Reveal delay={START + 100}>
            <h1 className="mt-6 font-serif text-[clamp(44px,7vw,100px)] font-medium leading-[0.98]">
              {profile.full_name}
              <span className="block italic text-gold">{profile.tagline}</span>
            </h1>
          </Reveal>

          <Reveal delay={START + 200}>
            <p className="mt-8 max-w-xl text-[clamp(15px,1.5vw,18px)] leading-relaxed text-muted-foreground">
              {profile.bio}
            </p>
            <p className={`${monoLabel} mt-6 flex flex-wrap gap-x-4 gap-y-1 text-faint`}>
              {profile.location && <span>{profile.location}</span>}
              {profile.languages && <span>{profile.languages}</span>}
            </p>
          </Reveal>

          <Reveal delay={START + 300}>
            <div className="mt-10 flex flex-wrap gap-3">
              <IrisLink href="#projets" className={pillSolid}>
                Voir mes projets
                <ArrowDown className="size-4" aria-hidden="true" />
              </IrisLink>
              <IrisLink href="#contact" className={pillGhost}>
                Me contacter
              </IrisLink>
            </div>
            <ul className="mt-8 flex gap-4">
              {socials.map(({ href, label, icon: Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className={iconCircle}
                  >
                    <Icon className="size-4" />
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {profile.avatar_url && (
          <Reveal delay={START + 200} className="hidden lg:block">
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-[32px] border border-gold/40"
              />
              <Image
                src={profile.avatar_url}
                alt={profile.full_name}
                width={400}
                height={400}
                priority
                sizes="300px"
                className="relative size-[300px] rounded-[26px] border border-border-strong object-cover"
              />
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
