import Container from "@/components/common/Container";
import PageIntro from "@/components/common/PageIntro";
import CTASection from "@/components/common/CTASection";
import type { LegalDoc } from "@/data/legal";

/**
 * Shared presentation for long-form legal documents (Privacy Policy, Terms):
 * a plain header and one readable column. Legal text comes from @/data/legal.
 */
export default function LegalLayout({ doc }: { doc: LegalDoc }) {
  // "Privacy" + "Policy" -> "Privacy policy"; "Terms of" + "Service" -> "Terms of service"
  const title = `${doc.title} ${doc.highlight.toLowerCase()}`;

  return (
    <>
      <PageIntro title={title} meta={`Last updated ${doc.updated}`} intro={doc.intro} />

      <section className="relative bg-paper py-16 md:py-20">
        <Container className="max-w-3xl">
          <div className="divide-y divide-neutral-900/[0.08] border-y border-neutral-900/[0.08]">
            {doc.sections.map((section) => (
              <section key={section.heading} className="py-8">
                <h2 className="font-display text-xl font-medium text-heading">{section.heading}</h2>

                {section.paragraphs?.map((p, i) => (
                  <p key={i} className="mt-3 text-base leading-relaxed text-faint">
                    {p}
                  </p>
                ))}

                {section.list && (
                  <ul className="mt-4 list-disc space-y-2 pl-5 text-base leading-relaxed text-faint marker:text-neutral-400">
                    {section.list.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>
        </Container>
      </section>

      <CTASection
        title="Questions about these terms?"
        subtitle="Get in touch and we will walk you through the details. We reply within 24 hours"
        primaryButtonLabel="Contact us"
        primaryButtonHref="/contact"
      />
    </>
  );
}
