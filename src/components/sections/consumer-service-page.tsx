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
  FileText,
  AlertTriangle,
  Clock,
  ArrowRight,
  ShieldAlert,
} from "lucide-react";
import { FAQPageJsonLd, LegalServiceJsonLd } from "@/components/sections/json-ld";

interface ConsumerServicePageProps {
  title: string;
  description: string;
  heroDescription: string;
  safetyNote?: string;
  whoThisHelps: string[];
  first7Days: { day: string; action: string }[];
  documentsChecklist: string[];
  faqs: { q: string; a: string }[];
}

export function ConsumerServicePage({
  title,
  description,
  heroDescription,
  safetyNote,
  whoThisHelps,
  first7Days,
  documentsChecklist,
  faqs,
}: ConsumerServicePageProps) {
  return (
    <>
      <LegalServiceJsonLd name={title} description={description} />
      <FAQPageJsonLd faqs={faqs} />

      {/* Safety Note */}
      {safetyNote && (
        <div className="bg-red-50 border-b border-red-200">
          <div className="container-wide section-padding py-3">
            <div className="flex items-start gap-3">
              <ShieldAlert className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
              <p className="text-sm text-red-800">{safetyNote}</p>
            </div>
          </div>
        </div>
      )}

      {/* Hero */}
      <section className="py-14 md:py-20" style={{ backgroundColor: "var(--color-tfa-cream)" }}>
        <div className="container-wide section-padding">
          <div className="max-w-3xl">
            <Badge className="mb-4 bg-[var(--color-tfa-sage-light)] text-[var(--color-tfa-navy)] border-0">
              Individuals &amp; Families
            </Badge>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">{title}</h1>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">{heroDescription}</p>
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
                  Call (03) 9123 4567
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Who This Helps */}
      <section className="py-14 md:py-18">
        <div className="container-wide section-padding">
          <h2 className="text-2xl md:text-3xl font-bold mb-8">Who this helps</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {whoThisHelps.map((item) => (
              <div key={item} className="flex items-start gap-3 p-4 rounded-lg bg-muted/50">
                <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" style={{ color: "var(--color-tfa-sage)" }} />
                <span className="text-sm leading-relaxed">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* First 7 Days */}
      <section className="py-14 md:py-18" style={{ backgroundColor: "var(--color-tfa-cream)" }}>
        <div className="container-wide section-padding">
          <div className="flex items-center gap-3 mb-8">
            <Clock className="w-6 h-6" style={{ color: "var(--color-tfa-navy)" }} />
            <h2 className="text-2xl md:text-3xl font-bold">What happens in the first 7 days</h2>
          </div>
          <div className="space-y-4 max-w-3xl">
            {first7Days.map((step) => (
              <div key={step.day} className="flex gap-4 items-start">
                <div className="w-20 shrink-0">
                  <Badge variant="outline" className="font-semibold text-xs">
                    {step.day}
                  </Badge>
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">{step.action}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Documents Checklist */}
      <section className="py-14 md:py-18">
        <div className="container-wide section-padding">
          <div className="flex items-center gap-3 mb-8">
            <FileText className="w-6 h-6" style={{ color: "var(--color-tfa-navy)" }} />
            <h2 className="text-2xl md:text-3xl font-bold">Documents you may need</h2>
          </div>
          <Card className="border-0 shadow-md max-w-2xl">
            <CardContent className="p-6">
              <ul className="space-y-3">
                {documentsChecklist.map((doc) => (
                  <li key={doc} className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-muted-foreground" />
                    <span className="text-sm">{doc}</span>
                  </li>
                ))}
              </ul>
              <p className="text-xs text-muted-foreground mt-4">
                Don&apos;t worry if you don&apos;t have everything. We can help you identify and gather what&apos;s needed.
              </p>
            </CardContent>
          </Card>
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
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">Ready to take the next step?</h2>
                <p className="text-white/70 text-lg mb-8 leading-relaxed">
                  Book a complimentary consultation to discuss your situation confidentially. No obligation,
                  no pressure. We will listen and help you understand your options.
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button asChild size="lg" style={{ backgroundColor: "var(--color-tfa-sage)", color: "white" }}>
                    <Link href="/contact">
                      <Calendar className="w-5 h-5 mr-2" />
                      Book a Consultation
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
          {safetyNote && (
            <div className="mt-6 p-4 bg-red-50 rounded-lg border border-red-200">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-red-800 mb-1">Safety information</p>
                  <p className="text-sm text-red-700">
                    If you are in immediate danger, call 000. For 24/7 family violence support, call 1800RESPECT
                    (1800 737 732). You can also contact Lifeline on 13 11 14.
                  </p>
                </div>
              </div>
            </div>
          )}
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
