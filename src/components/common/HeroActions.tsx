import { Link } from "react-router-dom";

export interface HeroAction {
  label: string;
  href: string;
}

export function HeroCtaButton({ action }: { action: HeroAction }) {
  const content = (
    <>
      {action.label}
      <span aria-hidden className="h-px w-[22px] bg-[#1a1c1e]" />
    </>
  );

  if (action.href.startsWith("#")) {
    return (
      <a href={action.href} className="hero-cta">
        {content}
      </a>
    );
  }

  return (
    <Link to={action.href} className="hero-cta">
      {content}
    </Link>
  );
}

export function SecondaryHeroLink({ action }: { action: HeroAction }) {
  const className =
    "inline-flex min-h-[44px] items-center font-mono text-xs font-medium uppercase tracking-[0.14em] text-[#3a3a3a] underline-offset-4 transition-colors duration-fast ease-out hover:text-black hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#15bcdf]";

  if (action.href.startsWith("#")) {
    return (
      <a href={action.href} className={className}>
        {action.label}
      </a>
    );
  }

  return (
    <Link to={action.href} className={className}>
      {action.label}
    </Link>
  );
}
