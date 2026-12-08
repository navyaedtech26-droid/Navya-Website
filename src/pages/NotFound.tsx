import { Link, useLocation } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Seo from "@/components/common/Seo";
import PageTransition from "@/components/effects/PageTransition";
import Container from "@/components/common/Container";

const LINKS = [
  { to: "/services", label: "Services and solutions" },
  { to: "/portfolio", label: "Portfolio" },
  { to: "/blog", label: "Insights" },
  { to: "/contact", label: "Contact us" },
];

export default function NotFound() {
  const location = useLocation();
  return (
    <PageTransition>
      <Seo
        title="404: Page Not Found | Navya EdTech"
        description="The page you are looking for could not be found. Return to Navya EdTech's homepage."
        path={location.pathname}
        index={false}
      />

      <section className="relative flex min-h-[80svh] items-center bg-paper pb-20 pt-32">
        <Container>
          <div className="max-w-xl">
            <p className="font-mono text-sm tabular-nums text-neutral-500">404</p>
            <h1 className="mt-3 font-display text-[2.25rem] font-medium leading-[1.08] tracking-[-0.02em] text-heading sm:text-5xl">
              Page not found
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-faint">
              The page you are looking for does not exist or has moved.
            </p>
            <Link
              to="/"
              className="mt-8 inline-flex h-12 items-center gap-2 rounded-xl bg-primary px-5 text-[15px] font-medium text-white transition-[background-color,transform] duration-fast ease-out hover:bg-primary-light active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              Back to home
              <ArrowRight size={16} strokeWidth={1.75} aria-hidden />
            </Link>

            <p className="mt-12 text-sm text-neutral-600">Or try one of these</p>
            <ul className="mt-2 divide-y divide-neutral-900/[0.08] border-y border-neutral-900/[0.08]">
              {LINKS.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="flex items-center justify-between py-3 text-[15px] text-heading underline-offset-4 hover:underline">
                    {l.label}
                    <ArrowRight size={16} strokeWidth={1.5} className="text-neutral-400" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>
    </PageTransition>
  );
}
