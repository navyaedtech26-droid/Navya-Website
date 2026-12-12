import { Link } from "react-router-dom";
import { ArrowUp } from "lucide-react";
import Container from "@/components/common/Container";
import SocialIconRow from "@/components/common/SocialIcons";
import { business, businessAddressLine, businessPhoneHref } from "@/data/business";
import { contactInfo } from "@/data/navigation";

const columns = [
  {
    title: "Services",
    links: [
      { label: "Custom software", href: "/services/custom-software-development" },
      { label: "Website development", href: "/services/websites" },
      { label: "Mobile apps", href: "/services/mobile-app-development" },
      { label: "AI solutions", href: "/services/ai-solutions" },
      { label: "UI/UX design", href: "/services/ui-ux-design" },
      { label: "DevOps", href: "/services/devops" },
      { label: "IT consulting", href: "/services/it-consulting" },
      { label: "All services", href: "/services" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "Custom ERP development", href: "/solutions/erp-systems" },
      { label: "CRM systems", href: "/solutions/crm-systems" },
      { label: "Billing and invoicing", href: "/solutions/billing-invoicing" },
      { label: "Learning management", href: "/solutions/learning-management-systems" },
      { label: "Inventory management", href: "/solutions/inventory-management" },
      { label: "Business intelligence", href: "/solutions/business-intelligence-analytics" },
      { label: "Digital transformation", href: "/solutions/digital-transformation" },
      { label: "All solutions", href: "/solutions" },
    ],
  },
  {
    title: "Industries",
    links: [
      { label: "Schools", href: "/industries/schools" },
      { label: "Hospitals and clinics", href: "/industries/hospitals" },
      { label: "Manufacturing", href: "/industries/manufacturing" },
      { label: "Hotels and resorts", href: "/industries/hotels" },
      { label: "Retail", href: "/industries/retail" },
      { label: "Real estate", href: "/industries/real-estate" },
      { label: "All industries", href: "/industries" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Portfolio", href: "/portfolio" },
      { label: "Insights", href: "/blog" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

const linkClass = "text-neutral-600 underline-offset-4 transition-colors duration-fast ease-out hover:text-heading hover:underline";

export default function Footer() {
  return (
    <footer className="relative border-t border-neutral-900/[0.08] bg-paper pb-10 pt-16 md:pt-20">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand column */}
          <div className="lg:col-span-3">
            <Link
              to="/"
              onClick={(e) => {
                if (window.location.pathname === "/") {
                  e.preventDefault();
                  window.location.reload();
                }
              }}
              className="inline-block rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              aria-label="Navya EdTech home"
            >
              <img src="/logo-navy.webp" alt="Navya EdTech" width={614} height={719} decoding="async" className="h-10 w-auto object-contain" />
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-neutral-600">
              A software team in Lalitpur building websites, apps and business systems for growing businesses in Nepal.
            </p>
            {/* NAP: must match the Google Business Profile word for word. */}
            <address className="mt-5 space-y-1.5 text-sm not-italic leading-relaxed text-neutral-600">
              <span className="block font-medium text-heading">{business.legalName}</span>
              <a href={business.mapsUrl} target="_blank" rel="noopener noreferrer" className={`block ${linkClass}`}>
                {businessAddressLine}
              </a>
              <a href={businessPhoneHref} className={`block ${linkClass}`}>
                {business.phone.display}
              </a>
              <a href={`mailto:${contactInfo.email}`} className={`block ${linkClass}`}>
                {contactInfo.email}
              </a>
            </address>
            <SocialIconRow includeEmail className="-ml-2 mt-4" />
          </div>

          {/* Link columns */}
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-4 lg:col-span-9">
            {columns.map((col) => (
              <div key={col.title}>
                <h2 className="text-sm font-medium text-heading">{col.title}</h2>
                <ul className="mt-4 space-y-3 text-sm">
                  {col.links.map((link) => (
                    <li key={link.href}>
                      <Link to={link.href} className={linkClass}>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col gap-6 border-t border-neutral-900/[0.08] pt-6 text-sm md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:gap-6">
            <p className="text-neutral-600">{`© ${new Date().getFullYear()} ${business.legalName}`}</p>
            <div className="flex flex-wrap gap-x-5 gap-y-2">
              <Link to="/privacy-policy" className={linkClass}>
                Privacy policy
              </Link>
              <Link to="/terms" className={linkClass}>
                Terms of service
              </Link>
              <Link to="/share-your-story" className={linkClass}>
                Share your story
              </Link>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="inline-flex items-center gap-1.5 text-neutral-600 transition-colors duration-fast ease-out hover:text-heading"
            >
              Back to top
              <ArrowUp size={14} strokeWidth={1.75} aria-hidden />
            </button>
          </div>
        </div>
      </Container>
    </footer>
  );
}
