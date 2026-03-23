import { Hero } from "@/components/Hero/Hero";
import { HomeAboutStrip } from "@/components/HomeAboutStrip/HomeAboutStrip";
import { HomeCTA } from "@/components/HomeCTA/HomeCTA";
import { ServicesOverview } from "@/components/ServicesOverview/ServicesOverview";
import { StatsSection } from "@/components/StatsSection/StatsSection";
import { TestimonialsSection } from "@/components/TestimonialsSection/TestimonialsSection";
import { SITE_SLOGAN } from "@/lib/brand";
import type { Metadata } from "next";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Home",
  description: `${SITE_SLOGAN} Financial advisory and consulting in Ghana for SMEs and corporates.`,
  openGraph: {
    title: "E.A. Finance Solutions | Home",
    description: SITE_SLOGAN,
    url: "/",
  },
};

export default function Home() {
  return (
    <div className={styles.home}>
      <Hero />
      <ServicesOverview />
      <HomeAboutStrip />
      <StatsSection />
      <TestimonialsSection />
      <HomeCTA />
    </div>
  );
}
