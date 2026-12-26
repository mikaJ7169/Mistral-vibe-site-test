import Link from "next/link";

export function Logo({ inverse = false }: { inverse?: boolean }) {
  return (
    <Link
      href="/#accueil"
      className={`group inline-flex items-center gap-3 font-sans text-lg font-bold tracking-[-0.04em] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal ${
        inverse ? "text-paper" : "text-ink"
      }`}
      aria-label="Robostral, retour à l’accueil"
    >
      <svg width="29" height="29" viewBox="0 0 29 29" aria-hidden="true" className="shrink-0">
        <rect width="29" height="29" fill="#FFD800" />
        <path d="M7 7h10.5a4.5 4.5 0 0 1 0 9H11v6H7V7Zm4 4v2h6a1 1 0 0 0 0-2h-6Z" fill="#111210" />
        <path d="M18 18h4v4h-4z" fill="#111210" />
      </svg>
      <span>ROBOSTRAL</span>
    </Link>
  );
}
