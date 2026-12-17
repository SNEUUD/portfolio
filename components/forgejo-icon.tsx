// Logo Forgejo (absent de lucide-react), en monochrome comme les autres icônes.
export function ForgejoIcon({ className }: { className?: string }) {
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
