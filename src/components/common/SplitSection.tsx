import type { ReactNode } from "react";
import Container from "@/components/common/Container";
import SectionHeading from "@/components/common/SectionHeading";
import { cn } from "@/lib/utils";

/** Hairline-divided list, used for rows inside a SplitSection. */
export const dividedList = "divide-y divide-neutral-900/[0.08] border-y border-neutral-900/[0.08]";

/** Vertical rhythm shared by the service and industry templates. */
export const sectionY = "py-16 md:py-24";

/**
 * Heading on the left (sticky on desktop), content on the right. The shared
 * section shape of the service/solution and industry page templates.
 */
export default function SplitSection({
  id,
  title,
  intro,
  tone = "paper",
  children,
}: {
  id?: string;
  title: string;
  intro?: string;
  tone?: "paper" | "mist";
  children: ReactNode;
}) {
  return (
    <section id={id} className={cn("relative scroll-mt-24", sectionY, tone === "mist" ? "bg-mist" : "bg-paper")}>
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16">
          <SectionHeading align="left" title={title} subtitle={intro} className="lg:sticky lg:top-28 lg:self-start" />
          <div>{children}</div>
        </div>
      </Container>
    </section>
  );
}
