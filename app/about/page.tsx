import { AboutMission } from "@/components/AboutMission/AboutMission";
import { AboutStory } from "@/components/AboutStory/AboutStory";
import { AboutValues } from "@/components/AboutValues/AboutValues";
import { PageHeader } from "@/components/PageHeader/PageHeader";
import { TeamSection } from "@/components/TeamSection/TeamSection";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description:
    "Company story, mission, values, and team for E.A. Finance Solutions in Ghana.",
  openGraph: {
    title: "About | E.A. Finance Solutions",
    description:
      "Integrity, compliance, and transparency guide our advisory practice across Ghana.",
    url: "/about",
  },
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        kicker="About us"
        title="Measured advice for serious operators."
        subtitle="We pair analytical rigor with regulatory awareness so your decisions hold up in the boardroom and on file."
      />
      <AboutStory />
      <AboutMission />
      <AboutValues />
      <TeamSection />
    </>
  );
}
