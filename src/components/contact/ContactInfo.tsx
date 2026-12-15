import { Mail, MapPin, Clock, Phone } from "lucide-react";
import { contactInfo } from "@/data/navigation";
import { business, businessAddressLine, businessPhoneHref } from "@/data/business";
import SocialIconRow from "@/components/common/SocialIcons";

// Only real, confirmed details. NAP comes from src/data/business.ts so it
// stays identical to the footer, the JSON-LD and the Google Business Profile.
const DETAILS = [
  { icon: Phone, label: "Phone", value: business.phone.display, href: businessPhoneHref },
  { icon: Mail, label: "Email", value: contactInfo.email, href: `mailto:${contactInfo.email}` },
  { icon: MapPin, label: "Address", value: businessAddressLine, href: business.mapsUrl, external: true },
  { icon: Clock, label: "Hours", value: "Monday to Friday, 10:00 to 18:00 NPT" },
];

// Keyless Google Maps embed centred on the Business Profile pin. Lazy-loaded
// so it costs nothing until the visitor scrolls to it. frame-src in the CSP
// (index.html) allows www.google.com and maps.google.com for this.
const MAP_EMBED = `https://maps.google.com/maps?q=${business.geo.latitude},${business.geo.longitude}&z=16&hl=en&output=embed`;

export default function ContactInfo() {
  return (
    <div className="lg:sticky lg:top-28 lg:self-start">
      <h2 className="font-display text-2xl font-medium text-heading sm:text-[1.75rem]">Get in touch</h2>
      <p className="mt-3 max-w-md text-base leading-relaxed text-faint">
        Use the form, call, or email us directly. Either way, you hear back within 24 hours
      </p>

      <dl className="mt-8 divide-y divide-neutral-900/[0.08] border-y border-neutral-900/[0.08]">
        {DETAILS.map((d) => (
          <div key={d.label} className="flex items-start gap-3 py-4">
            <d.icon size={18} strokeWidth={1.5} className="mt-0.5 shrink-0 text-neutral-500" aria-hidden />
            <div>
              <dt className="text-sm text-neutral-600">{d.label}</dt>
              <dd className="mt-0.5 text-[15px] text-heading">
                {d.href ? (
                  <a
                    href={d.href}
                    className="underline-offset-4 hover:underline"
                    {...(d.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  >
                    {d.value}
                  </a>
                ) : (
                  d.value
                )}
              </dd>
            </div>
          </div>
        ))}
      </dl>

      <div className="mt-6 overflow-hidden rounded-xl border border-neutral-900/[0.08] bg-neutral-100">
        <iframe
          title={`Map showing the ${business.name} office in ${business.address.street}, ${business.address.locality}`}
          src={MAP_EMBED}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="block aspect-[4/3] w-full border-0"
        />
      </div>
      <a
        href={business.mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3 inline-block text-sm text-neutral-600 underline-offset-4 hover:text-heading hover:underline"
      >
        Get directions on Google Maps
      </a>

      <p className="mt-6 text-sm text-neutral-600">Follow us</p>
      <SocialIconRow className="-ml-2 mt-2" />
    </div>
  );
}
