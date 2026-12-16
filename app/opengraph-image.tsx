import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { profile, skillsByCategory } from "@/lib/content";
import { siteUrl } from "@/lib/site";

// Image affichée quand le lien du portfolio est partagé (LinkedIn, Discord, X…).
// Générée au build à partir du contenu de lib/content.ts.
export const alt = `${profile.full_name}, ${profile.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Chemins écrits en dur : un chemin construit dynamiquement ferait embarquer
// tout le projet dans la sortie serveur.
const [geistRegular, geistSemiBold, geistMono, avatar] = await Promise.all([
  readFile(join(process.cwd(), "assets/fonts/Geist-Regular.ttf")),
  readFile(join(process.cwd(), "assets/fonts/Geist-SemiBold.ttf")),
  readFile(join(process.cwd(), "assets/fonts/GeistMono-Regular.ttf")),
  readFile(join(process.cwd(), "public/photos/avatar.jpg")),
]);

const avatarSrc = `data:image/jpeg;base64,${avatar.toString("base64")}`;

// Une sélection courte : les premières compétences front et back.
const highlightedSkills = skillsByCategory
  .flatMap(({ skills }) => skills.slice(0, 3))
  .slice(0, 7);

const colors = {
  background: "#0a0a0a",
  foreground: "#fafafa",
  muted: "#a1a1a1",
  border: "#2e2e2e",
};

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: colors.background,
          color: colors.foreground,
          fontFamily: "Geist",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 36 }}>
          <img
            src={avatarSrc}
            alt=""
            width={140}
            height={140}
            style={{ borderRadius: 9999, objectFit: "cover" }}
          />
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <div style={{ fontSize: 68, fontWeight: 600, letterSpacing: -1 }}>
              {profile.full_name}
            </div>
            <div style={{ fontSize: 34, color: colors.muted }}>
              {profile.title}
            </div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          <div style={{ fontSize: 36, lineHeight: 1.35, maxWidth: 920 }}>
            Applications web de bout en bout, du front jusqu&apos;à
            l&apos;infrastructure.
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
            {highlightedSkills.map((skill) => (
              <div
                key={skill}
                style={{
                  display: "flex",
                  padding: "8px 20px",
                  border: `2px solid ${colors.border}`,
                  borderRadius: 9999,
                  fontFamily: "Geist Mono",
                  fontSize: 24,
                }}
              >
                {skill}
              </div>
            ))}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            gap: 32,
            paddingTop: 28,
            borderTop: `2px solid ${colors.border}`,
            fontSize: 24,
            color: colors.muted,
          }}
        >
          <div style={{ display: "flex" }}>
            {profile.location} · {profile.availability}
          </div>
          <div style={{ display: "flex", fontFamily: "Geist Mono" }}>
            {siteUrl.replace(/^https?:\/\//, "")}
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Geist", data: geistRegular, weight: 400, style: "normal" },
        { name: "Geist", data: geistSemiBold, weight: 600, style: "normal" },
        { name: "Geist Mono", data: geistMono, weight: 400, style: "normal" },
      ],
    }
  );
}
