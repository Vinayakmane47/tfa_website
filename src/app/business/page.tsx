import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FileCheck, Users, Gavel, ShieldCheck, ArrowRight, Calendar, Phone } from "lucide-react";

export const metadata: Metadata = {
  title: "Legal Services for Businesses",
  description:
    "Commercial contracts, employment law, disputes, and compliance. TFA Legal provides practical, strategic legal support built for how businesses actually work.",
};

const services = [
  {
    slug: "commercial-contracts",
    title: "Commercial & Contracts",
    icon: FileCheck,
    description: "Contract drafting, review, negotiation, and commercial agreements - protecting your business interests with precision.",
    color: "var(--color-tfa-blue)",
  },
  {
    slug: "employment",
    title: "Employment & Workplace",
    icon: Users,
    description: "Employment contracts, workplace policies, unfair dismissal, and compliance - helping businesses manage their people obligations.",
    color: "var(--color-tfa-blue)",
  },
  {
    slug: "disputes",
    title: "Disputes & Litigation",
    icon: Gavel,
    description: "Commercial disputes, debt recovery, mediation, and litigation - resolving conflicts efficiently and strategically.",
    color: "var(--color-tfa-blue)",
  },
  {
    slug: "compliance",
    title: "Compliance & Risk",
    icon: ShieldCheck,
    description: "Regulatory compliance, risk management, privacy obligations, and governance - helping businesses stay ahead of their obligations.",
    color: "var(--color-tfa-blue)",
  },
];

export default function BusinessHub() {
  return (
    <>
      {/* Hero */}
      <section className="py-16 md:py-24" style={{ backgroundColor: "var(--color-tfa-cream)" }}>
        <div className="container-wide section-padding">
          <div className="max-w-3xl">
            <Badge className="mb-4 bg-[var(--color-tfa-blue)]/10 text-[var(--color-tfa-blue)] border-0">
              For Businesses
            </Badge>
            <h1 className="text-3xl md:text-5xl font-bold mb-6">
              Legal support built for how businesses actually work
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8 max-w-2xl">
              Running a business means managing risk, protecting your interests, and staying ahead of your
              legal obligations. TFA Legal provides practical, strategic commercial legal services - from
              contracts and employment to disputes and compliance - so you can focus on what you do best.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button asChild size="lg" style={{ backgroundColor: "var(--color-tfa-navy)" }}>
                <Link href="/contact">
                  <Calendar className="w-5 h-5 mr-2" />
                  Book a Business Consult
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href="tel:+61391234567">
                  <Phone className="w-5 h-5 mr-2" />
                  Call Now
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 md:py-20">
        <div className="container-wide section-padding">
          <h2 className="text-2xl md:text-3xl font-bold mb-10">Our business legal services</h2>
          <div className="grid sm:grid-cols-2 gap-6">
            {services.map((service) => (
              <Link key={service.slug} href={`/business/${service.slug}`}>
                <Card className="border-0 shadow-md hover:shadow-lg transition-all h-full group">
                  <CardContent className="p-7">
                    <div
                      className="w-11 h-11 rounded-lg flex items-center justify-center mb-4 text-white"
                      style={{ backgroundColor: service.color }}
                    >
                      <service.icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2 group-hover:text-[var(--color-tfa-blue)] transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-4">{service.description}</p>
                    <span className="text-sm font-medium inline-flex items-center gap-1" style={{ color: "var(--color-tfa-blue)" }}>
                      Learn more <ArrowRight className="w-4 h-4" />
                    </span>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-20" style={{ backgroundColor: "var(--color-tfa-cream)" }}>
        <div className="container-wide section-padding text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">Not sure what your business needs?</h2>
          <p className="text-muted-foreground text-lg mb-8 max-w-xl mx-auto">
            Book a complimentary 15-minute business consult. We will listen, assess your situation, and
            recommend the right service for your business. No obligation.
          </p>
          <Button asChild size="lg" style={{ backgroundColor: "var(--color-tfa-navy)" }}>
            <Link href="/contact">
              <Calendar className="w-5 h-5 mr-2" />
              Book a Business Consult
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}
