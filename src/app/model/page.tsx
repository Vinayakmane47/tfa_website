import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Brain,
  Scale,
  Heart,
  ArrowRight,
  Calendar,
  Users,
  Shield,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Our Model - Law + Wellbeing",
  description:
    "TFA Legal integrates legal support with psychology and counselling. Learn how our trauma-informed, client-first model works and why it delivers better outcomes.",
};

const workflow = [
  {
    step: 1,
    title: "Initial Contact & Intake",
    legal: "Your matter is assessed for legal merit, urgency, and jurisdiction. We identify the legal pathway and likely next steps.",
    wellbeing: "If indicators of distress, trauma, or complex personal circumstances are present, a wellbeing consultation is offered (never required).",
  },
  {
    step: 2,
    title: "Collaborative Planning",
    legal: "Your lawyer develops a legal strategy, gathers evidence, and prepares documents. You are briefed on the process, timelines, and costs.",
    wellbeing: "If engaged, our psychologist works with you on stress management, decision-making clarity, and communication skills relevant to your matter.",
  },
  {
    step: 3,
    title: "Active Legal Work",
    legal: "Negotiation, mediation, court preparation, or transactional work proceeds. Your lawyer keeps you informed and involved at each stage.",
    wellbeing: "Ongoing wellbeing support is available as needed, particularly before and after high-stress events like court appearances or mediations.",
  },
  {
    step: 4,
    title: "Resolution & Transition",
    legal: "Your matter reaches its outcome. We ensure all documents are finalised and obligations are clear.",
    wellbeing: "Transition support helps you adjust to outcomes and plan for the future. Referrals to ongoing services are made if needed.",
  },
];

export default function ModelPage() {
  return (
    <>
      {/* Hero */}
      <section className="py-16 md:py-24" style={{ backgroundColor: "var(--color-tfa-cream)" }}>
        <div className="container-wide section-padding">
          <div className="max-w-3xl">
            <Badge className="mb-4 bg-[var(--color-tfa-sage-light)] text-[var(--color-tfa-navy)] border-0">
              Our Approach
            </Badge>
            <h1 className="text-3xl md:text-5xl font-bold mb-6">
              Law + Wellbeing: an integrated model
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed mb-4">
              At TFA Legal, we recognised that legal outcomes are often shaped by factors beyond the law
              itself. Stress, trauma, communication breakdowns, and decision fatigue can all affect how
              a person engages with their legal matter and the outcomes they achieve.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Our model brings qualified lawyers and registered psychologists into a single, coordinated
              practice. This is not therapy bolted onto legal work. It is a structured, evidence-based
              approach where legal and psychological support work together to help clients navigate
              their matters with clarity and confidence.
            </p>
          </div>
        </div>
      </section>

      {/* What this means */}
      <section className="py-14 md:py-18">
        <div className="container-wide section-padding">
          <h2 className="text-2xl md:text-3xl font-bold mb-10">What this means in practice</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-0 shadow-md">
              <CardContent className="p-7">
                <Scale className="w-8 h-8 mb-4" style={{ color: "var(--color-tfa-blue)" }} />
                <h3 className="text-lg font-semibold mb-3">Legal expertise first</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Your legal matter is always led by a qualified, experienced lawyer. The legal strategy,
                  advice, and representation are never diluted. Wellbeing support enhances your ability
                  to engage with the legal process.
                </p>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-md">
              <CardContent className="p-7">
                <Brain className="w-8 h-8 mb-4" style={{ color: "var(--color-tfa-sage)" }} />
                <h3 className="text-lg font-semibold mb-3">Psychology support alongside</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Our registered psychologists and counsellors understand the legal context. They provide
                  targeted support for stress, trauma, communication, and decision-making, not open-ended
                  therapy.
                </p>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-md">
              <CardContent className="p-7">
                <Shield className="w-8 h-8 mb-4" style={{ color: "var(--color-tfa-navy)" }} />
                <h3 className="text-lg font-semibold mb-3">Clear boundaries maintained</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Your lawyer provides legal advice. Your psychologist provides psychological support.
                  These roles do not overlap. Confidentiality is maintained within each relationship,
                  with your consent guiding any information sharing.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Workflow */}
      <section className="py-14 md:py-18" style={{ backgroundColor: "var(--color-tfa-cream)" }}>
        <div className="container-wide section-padding">
          <h2 className="text-2xl md:text-3xl font-bold mb-10">How sessions work</h2>
          <div className="space-y-8 max-w-4xl">
            {workflow.map((step) => (
              <div key={step.step} className="flex gap-6">
                <div className="shrink-0">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm"
                    style={{ backgroundColor: "var(--color-tfa-navy)" }}
                  >
                    {step.step}
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold mb-4">{step.title}</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="bg-white rounded-lg p-4 shadow-sm border border-border">
                      <div className="flex items-center gap-2 mb-2">
                        <Scale className="w-4 h-4" style={{ color: "var(--color-tfa-blue)" }} />
                        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Legal</span>
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed">{step.legal}</p>
                    </div>
                    <div className="bg-white rounded-lg p-4 shadow-sm border border-border">
                      <div className="flex items-center gap-2 mb-2">
                        <Heart className="w-4 h-4" style={{ color: "var(--color-tfa-sage)" }} />
                        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Wellbeing</span>
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed">{step.wellbeing}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* When referrals happen */}
      <section className="py-14 md:py-18">
        <div className="container-wide section-padding">
          <h2 className="text-2xl md:text-3xl font-bold mb-8">When wellbeing referrals happen</h2>
          <div className="max-w-3xl space-y-4">
            {[
              "When a client is experiencing visible distress or difficulty engaging with their legal matter",
              "During family violence matters, where trauma-informed support is often essential",
              "Before and after high-stress events such as court appearances, mediations, or difficult negotiations",
              "When a client requests wellbeing support at any stage of their matter",
              "During family law matters involving children, where parental wellbeing directly affects outcomes",
              "When criminal proceedings are causing significant anxiety or affecting daily functioning",
            ].map((item) => (
              <div key={item} className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" style={{ color: "var(--color-tfa-sage)" }} />
                <p className="text-sm leading-relaxed">{item}</p>
              </div>
            ))}
            <div className="mt-6 p-4 bg-muted rounded-lg flex items-start gap-3">
              <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-muted-foreground" />
              <p className="text-sm text-muted-foreground">
                Wellbeing support is always voluntary. It is offered, never mandated. You remain in
                control of which services you access throughout your matter.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Who delivers */}
      <section className="py-14 md:py-18" style={{ backgroundColor: "var(--color-tfa-cream)" }}>
        <div className="container-wide section-padding">
          <h2 className="text-2xl md:text-3xl font-bold mb-8">Who delivers the support</h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-3xl">
            <Card className="border-0 shadow-md">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Scale className="w-6 h-6" style={{ color: "var(--color-tfa-blue)" }} />
                  <h3 className="font-semibold">Legal Team</h3>
                </div>
                <ul className="space-y-2">
                  {[
                    "Admitted lawyers with practising certificates",
                    "Specialists in family, criminal, commercial, and employment law",
                    "Members of the relevant Law Society",
                    "Bound by legal professional privilege",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-md">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Heart className="w-6 h-6" style={{ color: "var(--color-tfa-sage)" }} />
                  <h3 className="font-semibold">Wellbeing Team</h3>
                </div>
                <ul className="space-y-2">
                  {[
                    "Registered psychologists and accredited counsellors",
                    "Experience with legal-context support",
                    "Trauma-informed practice frameworks",
                    "Bound by AHPRA and ACA professional standards",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-20">
        <div className="container-wide section-padding text-center">
          <Users className="w-10 h-10 mx-auto mb-6" style={{ color: "var(--color-tfa-navy)" }} />
          <h2 className="text-2xl md:text-3xl font-bold mb-4">Experience the difference</h2>
          <p className="text-muted-foreground text-lg mb-8 max-w-xl mx-auto">
            Book a complimentary consultation to see how our integrated model can support your legal matter.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button asChild size="lg" style={{ backgroundColor: "var(--color-tfa-navy)" }}>
              <Link href="/contact">
                <Calendar className="w-5 h-5 mr-2" />
                Book a Consultation
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/team">
                Meet the Team
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
