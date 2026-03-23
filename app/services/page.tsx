import { PageHeader } from "@/components/PageHeader/PageHeader";
import { ServiceBlocks } from "@/components/ServiceBlocks/ServiceBlocks";
import { ServicesDeskHighlight } from "@/components/ServicesDeskHighlight/ServicesDeskHighlight";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Financial consulting, business advisory, tax and SSNIT compliance, payroll preparation, accounting software setup, and investment guidance aligned with Ghana standards.",
  openGraph: {
    title: "Services | E.A. Finance Solutions",
    description:
      "Detailed service lines with clear deliverables and compliance-aware execution.",
    url: "/services",
  },
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        kicker="Capabilities"
        title="Services built around defensible outcomes."
        subtitle="Each engagement begins with scope, milestones, and reporting expectations confirmed in writing."
      />
      <ServicesDeskHighlight />
      <ServiceBlocks />
    </>
  );
}
