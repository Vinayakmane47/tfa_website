import type { Metadata } from "next";
import { BusinessServicePage } from "@/components/sections/business-service-page";
import servicesData from "@/data/services.json";

const service = servicesData.business.find((s) => s.slug === "commercial-contracts")!;

export const metadata: Metadata = {
  title: service.title,
  description: service.description,
};

export default function CommercialContractsPage() {
  return <BusinessServicePage {...service} />;
}
