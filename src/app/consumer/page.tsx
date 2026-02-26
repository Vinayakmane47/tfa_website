import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Heart, Shield, Scale, FileText, ArrowRight, Calendar, Phone, Brain } from "lucide-react";

export const metadata: Metadata = {
  title: "Legal Services for Individuals & Families",
  description:
    "Family law, family violence protection, criminal defence, and wills & estates. TFA Legal provides trauma-informed legal support with integrated psychology and counselling.",
};

const services = [
  {
    slug: "family-law",
    title: "Family & Parenting",
    icon: Heart,
    description: "Separation, divorce, parenting arrangements, property settlements, and child support matters.",
    color: "var(--color-tfa-sage)",
  },
  {
    slug: "family-violence",
    title: "Family Violence & Protection Orders",
    icon: Shield,
    description: "Intervention orders, safety planning, and legal protection delivered with trauma-informed care.",
    color: "var(--color-tfa-red)",
  },
  {
    slug: "criminal-law",
    title: "Criminal Defence",
    icon: Scale,
    description: "Representation for charges, bail applications, and court appearances with wellbeing support.",
    color: "var(--color-tfa-blue)",
  },
  {
    slug: "wills-estates",
    title: "Wills & Estates",
    icon: FileText,
    description: "Wills, powers of attorney, estate planning, probate, and estate disputes.",
    color: "var(--color-tfa-warm)",
  },
];

export default function ConsumerHub() {
  return (
    <>
      {/* Hero */}
      <section className="py-16 md:py-24" style={{ backgroundColor: "var(--color-tfa-cream)" }}>
        <div className="container-wide section-padding">
          <div className="max-w-3xl">
            <Badge className="mb-4 bg-[var(--color-tfa-sage-light)] text-[var(--color-tfa-navy)] border-0">
              For Individuals & Families
            </Badge>
            <h1 className="text-3xl md:text-5xl font-bold mb-6">
              Legal support that understands what you&apos;re going through
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8 max-w-2xl">
              Legal matters are rarely just legal. They often involve stress, uncertainty, and deeply personal
              circumstances. At TFA Legal, our lawyers work alongside qualified psychologists to help you
              navigate your matter with clarity, confidence, and genuine support.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button asChild size="lg" style={{ backgroundColor: "var(--color-tfa-navy)" }}>
                <Link href="/contact">
                  <Calendar className="w-5 h-5 mr-2" />
                  Book a Free Consultation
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
          <h2 className="text-2xl md:text-3xl font-bold mb-10">Our individual & family legal services</h2>
          <div className="grid sm:grid-cols-2 gap-6">
            {services.map((service) => (
              <Link key={service.slug} href={`/consumer/${service.slug}`}>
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

      {/* Wellbeing Difference */}
      <section className="py-16 md:py-20" style={{ backgroundColor: "var(--color-tfa-cream)" }}>
        <div className="container-wide section-padding">
          <div className="max-w-3xl mx-auto text-center">
            <div className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-6" style={{ backgroundColor: "var(--color-tfa-sage-light)" }}>
              <Brain className="w-7 h-7" style={{ color: "var(--color-tfa-navy)" }} />
            </div>
            <h2 className="text-2xl md:text-3xl font-bold mb-4">The wellbeing difference</h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              Every individual and family client at TFA Legal has access to our integrated psychology and counselling
              support. This is not generic wellness advice. Our qualified psychologists work alongside your
              lawyer to help you manage stress, communicate effectively, and make clear decisions
              throughout your legal matter.
            </p>
            <Button asChild variant="outline">
              <Link href="/model">
                Learn about our integrated model
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-20">
        <div className="container-wide section-padding text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">Not sure where to start?</h2>
          <p className="text-muted-foreground text-lg mb-8 max-w-xl mx-auto">
            Book a complimentary 15-minute consultation. We will listen, understand your situation, and
            point you in the right direction. No obligation.
          </p>
          <Button asChild size="lg" style={{ backgroundColor: "var(--color-tfa-navy)" }}>
            <Link href="/contact">
              <Calendar className="w-5 h-5 mr-2" />
              Book a Complimentary Consultation
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}
