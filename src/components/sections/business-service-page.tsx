"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Calendar,
  Phone,
  CheckCircle2,
  FileCheck,
  ArrowRight,
} from "lucide-react";
import { FAQPageJsonLd, LegalServiceJsonLd } from "@/components/sections/json-ld";

interface BusinessServicePageProps {
  title: string;
  description: string;
  commonProblems: string[];
  deliverables: string[];
  engagementOptions: { name: string; description: string; type: string }[];
  faqs: { q: string; a: string }[];
}

export function BusinessServicePage({
  title,
  description,
  commonProblems,
  deliverables,
  engagementOptions,
  faqs,
}: BusinessServicePageProps) {
  return (
    <>
      <LegalServiceJsonLd name={title} description={description} />
      <FAQPageJsonLd faqs={faqs} />

      {/* Hero */}
      <section className="py-14 md:py-20" style={{ backgroundColor: "var(--color-tfa-cream)" }}>
        <div className="container-wide section-padding">
          <div className="max-w-3xl">
            <Badge className="mb-4 bg-[var(--color-tfa-blue)]/10 text-[var(--color-tfa-blue)] border-0">
              Business Legal Services
            </Badge>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">{title}</h1>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">{description}</p>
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
                  Call (03) 9123 4567
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Common Problems */}
      <section className="py-14 md:py-18">
        <div className="container-wide section-padding">
          <h2 className="text-2xl md:text-3xl font-bold mb-8">Common problems we solve</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {commonProblems.map((item) => (
              <div key={item} className="flex items-start gap-3 p-4 rounded-lg bg-muted/50">
                <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" style={{ color: "var(--color-tfa-blue)" }} />
                <span className="text-sm leading-relaxed">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Deliverables */}
      <section className="py-14 md:py-18" style={{ backgroundColor: "var(--color-tfa-cream)" }}>
        <div className="container-wide section-padding">
          <h2 className="text-2xl md:text-3xl font-bold mb-8">Deliverables you get</h2>
          <div className="space-y-4 max-w-3xl">
            {deliverables.map((item) => (
              <div key={item} className="flex items-start gap-3">
                <FileCheck className="w-5 h-5 shrink-0 mt-0.5" style={{ color: "var(--color-tfa-blue)" }} />
                <span className="text-sm leading-relaxed">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Engagement Options */}
      <section className="py-14 md:py-18">
        <div className="container-wide section-padding">
          <h2 className="text-2xl md:text-3xl font-bold mb-8">Engagement options</h2>
          <div className="grid sm:grid-cols-2 gap-6 max-w-4xl">
            {engagementOptions.map((option) => (
              <Card key={option.name} className="border-0 shadow-md">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-semibold">{option.name}</h3>
                    <Badge variant="outline" className="text-xs shrink-0 ml-2">
                      {option.type}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{option.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-14 md:py-18" style={{ backgroundColor: "var(--color-tfa-cream)" }}>
        <div className="container-wide section-padding">
          <h2 className="text-2xl md:text-3xl font-bold mb-8">Frequently asked questions</h2>
          <div className="max-w-3xl">
            <Accordion type="single" collapsible className="space-y-3">
              {faqs.map((faq, i) => (
                <AccordionItem key={i} value={`faq-${i}`} className="bg-white rounded-lg border-0 shadow-sm px-5">
                  <AccordionTrigger className="text-sm font-medium text-left py-4 hover:no-underline">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm text-muted-foreground leading-relaxed pb-4">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* CTA Block */}
      <section className="py-16 md:py-20">
        <div className="container-wide section-padding">
          <Card className="border-0 shadow-lg overflow-hidden" style={{ backgroundColor: "var(--color-tfa-navy)" }}>
            <CardContent className="p-8 md:p-12">
              <div className="max-w-2xl">
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">Ready to protect your business?</h2>
                <p className="text-white/70 text-lg mb-8 leading-relaxed">
                  Book a business consult to discuss your needs with one of our commercial lawyers.
                  We will assess your situation and recommend the right approach. No obligation.
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button asChild size="lg" style={{ backgroundColor: "var(--color-tfa-blue)", color: "white" }}>
                    <Link href="/contact">
                      <Calendar className="w-5 h-5 mr-2" />
                      Book a Business Consult
                    </Link>
                  </Button>
                  <Button asChild size="lg" className="bg-white text-[var(--color-tfa-navy)] hover:bg-white/90 font-semibold">
                    <a href="tel:+61391234567">
                      <Phone className="w-5 h-5 mr-2" />
                      Call (03) 9123 4567
                    </a>
                  </Button>
                  <Button asChild size="lg" className="bg-white/15 text-white border-2 border-white/40 hover:bg-white/25 font-semibold">
                    <Link href="/contact">
                      Request a Call Back
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Link>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Disclaimer */}
      <div className="container-wide section-padding pb-8">
        <p className="text-xs text-muted-foreground max-w-3xl">
          The information on this page is general in nature and does not constitute legal advice. Your
          situation is unique, and you should obtain specific legal advice relevant to your circumstances
          before taking any action. TFA Legal is an incorporated legal practice. Liability limited by a
          scheme approved under Professional Standards Legislation.
        </p>
      </div>
    </>
  );
}
