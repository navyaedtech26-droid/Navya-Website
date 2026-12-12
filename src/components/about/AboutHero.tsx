import VideoHero, { ABOUT_HERO_VIDEO } from "@/components/common/VideoHero";

export default function AboutHero() {
  return (
    <VideoHero
      variant="split"
      videoSrc={ABOUT_HERO_VIDEO}
      lines={[
        { text: "About" },
        { text: "Navya", indent: true, accent: true },
      ]}
      intro="We started Navya EdTech (Navya Edtech Pvt. Ltd.) in Gwarko, Lalitpur in 2026 to build the websites, apps and business systems that help growing businesses in Nepal run with less manual work."
      cta={{ label: "Learn more", href: "#why-we-started" }}
    />
  );
}
