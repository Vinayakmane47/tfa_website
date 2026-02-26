import type { Metadata } from "next";
import { ConsumerServicePage } from "@/components/sections/consumer-service-page";
import servicesData from "@/data/services.json";

const service = servicesData.consumer.find((s) => s.slug === "family-violence")!;

export const metadata: Metadata = {
  title: service.title,
  description: service.description,
};

export default function FamilyViolencePage() {
  return <ConsumerServicePage {...service} safetyNote={service.safetyNote} />;
}
