// How reviews are handled. Kept factual: submissions go into a moderation
// queue in the admin dashboard and only approved ones are published.
const POINTS = [
  {
    title: "Only real clients",
    text: "We only publish reviews from businesses we have actually worked with",
  },
  {
    title: "Reviewed before publishing",
    text: "Every submission is read by our team. Approved reviews may appear on our website with your name, role and company",
  },
  {
    title: "An honest rating",
    text: "Choose the rating that matches your experience. We would rather hear what could be better",
  },
];

export default function TestimonialInfo() {
  return (
    <div>
      <h2 className="font-display text-2xl font-medium text-heading sm:text-[1.75rem]">How reviews work</h2>
      <dl className="mt-8 divide-y divide-neutral-900/[0.08] border-y border-neutral-900/[0.08]">
        {POINTS.map((p) => (
          <div key={p.title} className="py-5">
            <dt className="font-display text-base font-medium text-heading">{p.title}</dt>
            <dd className="mt-1.5 text-[15px] leading-relaxed text-faint">{p.text}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
