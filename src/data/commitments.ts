/**
 * What Navya commits to on every project. Navya started in 2026, so the site
 * makes no track-record claims (project counts, retention, SLAs, years).
 * Every item here was confirmed by the owner on 2026-12-02; add to this list
 * only with the owner's confirmation.
 */
export interface Commitment {
  /** Stable key, so a page can pick specific commitments without matching on copy. */
  id: "reply" | "no-obligation" | "nda" | "timeline" | "support";
  title: string;
  text: string;
}

export const commitments: Commitment[] = [
  {
    id: "reply",
    title: "A reply within 24 hours",
    text: "Send us a message and you hear back within a day, with a time for a short discovery call",
  },
  {
    id: "no-obligation",
    title: "No obligation after the first call",
    text: "The discovery call is for understanding your problem. There is no pressure to sign anything afterwards",
  },
  {
    id: "nda",
    title: "An NDA when you need one",
    text: "We sign a non-disclosure agreement before you share anything sensitive",
  },
  {
    id: "timeline",
    title: "A timeline with clear milestones",
    text: "After discovery you get a plan broken into milestones, so you can see what arrives when",
  },
  {
    id: "support",
    title: "Support after launch",
    text: "We monitor, maintain and extend what we build once it is live, instead of handing it over and disappearing",
  },
];
