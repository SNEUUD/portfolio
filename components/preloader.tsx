// Écran de chargement affiché à l'ouverture de la page : il s'efface tout seul en CSS
// (voir `animate-preloader-out`), même sans JS, et n'apparaît pas si l'utilisateur
// a demandé à réduire les animations.
export function Preloader({ initial }: { initial: string }) {
  return (
    <div
      aria-hidden="true"
      className="animate-preloader-out pointer-events-none fixed inset-0 z-[70] flex flex-col items-center justify-center gap-5 bg-background"
    >
      <span className="font-serif text-[clamp(40px,8vw,64px)] leading-none">
        {initial}
      </span>
      <span className="size-[46px] animate-spin rounded-full border-[1.5px] border-border-strong border-t-gold [animation-duration:1s]" />
      <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-faint">
        Chargement…
      </span>
    </div>
  );
}
