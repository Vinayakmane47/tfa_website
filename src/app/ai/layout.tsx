import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Services - TFA Assist (Beta)",
  description:
    "AI-assisted legal tools to help you prepare for your consultation. Intake assistance, document triage, appointment preparation, and contract review - all reviewed by a qualified lawyer.",
};

export default function AILayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
