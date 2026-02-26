import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Resources & Insights",
  description:
    "Legal resources, guides, and articles from TFA Legal. Practical information on family law, criminal law, business contracts, compliance, and wellbeing.",
};

export default function ResourcesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
