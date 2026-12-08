import { Mail, MapPin, Clock } from "lucide-react";
import { contactInfo } from "@/data/navigation";
import SocialIconRow from "@/components/common/SocialIcons";

// Only real, confirmed details. The phone number was a placeholder
// (+977 980-000-0000) and is hidden until a real one is provided.
const DETAILS = [
  { icon: Mail, label: "Email", value: contactInfo.email, href: `mailto:${contactInfo.email}` },
  { icon: MapPin, label: "Address", value: "Gwarko, Lalitpur, Nepal" },
  { icon: Clock, label: "Hours", value: "Monday to Friday, 9:00 to 18:00 NPT" },
];

export default function ContactInfo() {
  return (
    <div className="lg:sticky lg:top-28 lg:self-start">
      <h2 className="font-display text-2xl font-medium text-heading sm:text-[1.75rem]">Get in touch</h2>
      <p className="mt-3 max-w-md text-base leading-relaxed text-faint">
        Use the form, or email us directly. Either way, you hear back within 24 hours
      </p>

      <dl className="mt-8 divide-y divide-neutral-900/[0.08] border-y border-neutral-900/[0.08]">
        {DETAILS.map((d) => (
          <div key={d.label} className="flex items-start gap-3 py-4">
            <d.icon size={18} strokeWidth={1.5} className="mt-0.5 shrink-0 text-neutral-500" aria-hidden />
            <div>
              <dt className="text-sm text-neutral-600">{d.label}</dt>
              <dd className="mt-0.5 text-[15px] text-heading">
                {d.href ? (
                  <a href={d.href} className="underline-offset-4 hover:underline">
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

      <p className="mt-6 text-sm text-neutral-600">Follow us</p>
      <SocialIconRow className="-ml-2 mt-2" />
    </div>
  );
}
