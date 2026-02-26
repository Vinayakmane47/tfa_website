import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Book a complimentary consultation with TFA Legal. Melbourne and Brisbane offices. Phone, video, and in-person appointments available.",
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
