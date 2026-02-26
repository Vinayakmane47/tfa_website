import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Calendar,
  CheckCircle2,
  DollarSign,
  FileText,
  Clock,
  CreditCard,
  HelpCircle,
  ArrowRight,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Fees & Pricing",
  description:
    "Transparent legal fees and pricing at TFA Legal. Complimentary consultations, fixed-fee packages, and clear billing for individual, family, and business legal services.",
};

const consumerPackages = [
  { name: "Simple Will", range: "$550 - $880", description: "Single will with standard provisions" },
  { name: "Will + Power of Attorney Package", range: "$990 - $1,650", description: "Will, enduring power of attorney, and appointment of medical treatment decision-maker" },
  { name: "Consent Orders (Parenting)", range: "$1,650 - $3,300", description: "Preparation and filing of consent orders for agreed parenting arrangements" },
  { name: "Consent Orders (Property)", range: "$2,200 - $4,400", description: "Preparation and filing of consent orders for agreed property settlement" },
  { name: "Intervention Order Application", range: "$1,100 - $2,750", description: "Preparation and representation for an intervention order application" },
  { name: "Criminal Mention / First Appearance", range: "$880 - $1,650", description: "Representation at a first court appearance or mention" },
];

const businessPackages = [
  { name: "Contract Review", range: "$660 - $1,650", description: "Review of a single commercial contract with risk memo and redline" },
  { name: "Contract Drafting", range: "$1,100 - $3,300", description: "Custom drafting of a commercial agreement" },
  { name: "Employment Contract Suite (up to 5)", range: "$1,650 - $3,300", description: "Drafting or review of employment contracts for your team" },
  { name: "Workplace Policy Package", range: "$2,200 - $4,400", description: "Core workplace policies tailored to your business" },
  { name: "Compliance Audit", range: "$3,300 - $6,600", description: "Assessment of your business against applicable regulatory requirements" },
  { name: "Letter of Demand", range: "$550 - $1,100", description: "Formal demand letter for debt recovery or contractual breach" },
];

const costFactors = [
  "The complexity and nature of the legal issue",
  "The volume of documents and evidence involved",
  "Whether the matter is contested or can be resolved by agreement",
  "The court or jurisdiction involved",
  "The urgency of the matter",
  "Whether expert reports or specialist advice are required",
];

export default function FeesPage() {
  return (
    <>
      {/* Hero */}
      <section className="py-16 md:py-24" style={{ backgroundColor: "var(--color-tfa-cream)" }}>
        <div className="container-wide section-padding">
          <div className="max-w-3xl">
            <Badge className="mb-4 bg-[var(--color-tfa-sage-light)] text-[var(--color-tfa-navy)] border-0">
              Pricing
            </Badge>
            <h1 className="text-3xl md:text-5xl font-bold mb-6">
              Transparent fees, no surprises
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              We believe in clear, upfront pricing. You will always know the likely cost of your matter
              before we begin, and we will keep you informed if anything changes. No hidden fees,
              no unexpected invoices.
            </p>
          </div>
        </div>
      </section>

      {/* Complimentary Consultation */}
      <section className="py-14 md:py-18">
        <div className="container-wide section-padding">
          <Card className="border-0 shadow-lg overflow-hidden" style={{ backgroundColor: "var(--color-tfa-navy)" }}>
            <CardContent className="p-8 md:p-10">
              <div className="flex flex-col md:flex-row gap-8 items-start">
                <div className="flex-1">
                  <Badge className="mb-4 bg-white/10 text-white border-0">Complimentary</Badge>
                  <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
                    Initial consultation - no cost, no obligation
                  </h2>
                  <p className="text-white/70 leading-relaxed mb-6">
                    Every client relationship begins with a complimentary consultation (up to 30 minutes, by phone
                    or video). This allows us to understand your situation, assess how we can help, and provide
                    you with a clear indication of costs before you decide to proceed.
                  </p>
                  <div className="space-y-2 mb-6">
                    {[
                      "Understand your legal situation and options",
                      "Get an indication of likely costs and timeframes",
                      "Learn whether our integrated model is right for you",
                      "No obligation to proceed",
                    ].map((item) => (
                      <div key={item} className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[var(--color-tfa-sage-light)]" />
                        <span className="text-sm text-white/80">{item}</span>
                      </div>
                    ))}
                  </div>
                  <Button asChild style={{ backgroundColor: "var(--color-tfa-sage)", color: "white" }}>
                    <Link href="/contact">
                      <Calendar className="w-4 h-4 mr-2" />
                      Book Your Free Consultation
                    </Link>
                  </Button>
                </div>
                <div className="shrink-0 md:w-48 flex flex-col items-center justify-center p-6 bg-white/5 rounded-xl">
                  <DollarSign className="w-12 h-12 text-white/40 mb-2" />
                  <span className="text-3xl font-bold text-white">$0</span>
                  <span className="text-sm text-white/60">Up to 30 minutes</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Consumer Packages */}
      <section className="py-14 md:py-18" style={{ backgroundColor: "var(--color-tfa-cream)" }}>
        <div className="container-wide section-padding">
          <div className="flex items-center gap-3 mb-8">
            <FileText className="w-6 h-6" style={{ color: "var(--color-tfa-sage)" }} />
            <h2 className="text-2xl md:text-3xl font-bold">Individual & family fixed-fee packages</h2>
          </div>
          <p className="text-muted-foreground mb-8 max-w-2xl">
            We offer fixed-fee packages for common individual and family legal services. These give you cost certainty
            from the outset. Fees are indicative and may vary based on complexity.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {consumerPackages.map((pkg) => (
              <Card key={pkg.name} className="border-0 shadow-sm">
                <CardContent className="p-5">
                  <h3 className="font-semibold mb-1">{pkg.name}</h3>
                  <p className="text-lg font-bold mb-2" style={{ color: "var(--color-tfa-navy)" }}>{pkg.range}</p>
                  <p className="text-xs text-muted-foreground">{pkg.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
          <p className="text-xs text-muted-foreground mt-4">
            All fees are GST inclusive. Disbursements (court filing fees, search fees) are additional and will be quoted separately.
          </p>
        </div>
      </section>

      {/* Business Packages */}
      <section className="py-14 md:py-18">
        <div className="container-wide section-padding">
          <div className="flex items-center gap-3 mb-8">
            <FileText className="w-6 h-6" style={{ color: "var(--color-tfa-blue)" }} />
            <h2 className="text-2xl md:text-3xl font-bold">Business fixed-fee packages</h2>
          </div>
          <p className="text-muted-foreground mb-8 max-w-2xl">
            Our business packages are designed for clarity and value. For complex or ongoing matters,
            we offer hourly or capped-fee arrangements with transparent estimates.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {businessPackages.map((pkg) => (
              <Card key={pkg.name} className="border-0 shadow-sm">
                <CardContent className="p-5">
                  <h3 className="font-semibold mb-1">{pkg.name}</h3>
                  <p className="text-lg font-bold mb-2" style={{ color: "var(--color-tfa-navy)" }}>{pkg.range}</p>
                  <p className="text-xs text-muted-foreground">{pkg.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
          <p className="text-xs text-muted-foreground mt-4">
            All fees are GST inclusive. Disbursements are additional and will be quoted separately.
          </p>
        </div>
      </section>

      {/* What Affects Cost */}
      <section className="py-14 md:py-18" style={{ backgroundColor: "var(--color-tfa-cream)" }}>
        <div className="container-wide section-padding">
          <h2 className="text-2xl md:text-3xl font-bold mb-8">What affects cost</h2>
          <div className="grid sm:grid-cols-2 gap-3 max-w-3xl">
            {costFactors.map((factor) => (
              <div key={factor} className="flex items-start gap-3 p-3">
                <HelpCircle className="w-4 h-4 shrink-0 mt-0.5 text-muted-foreground" />
                <span className="text-sm">{factor}</span>
              </div>
            ))}
          </div>
          <p className="text-sm text-muted-foreground mt-6 max-w-2xl">
            We provide a detailed costs estimate before commencing work and will update you promptly
            if the scope of your matter changes. You will never be surprised by an invoice.
          </p>
        </div>
      </section>

      {/* Billing Policies */}
      <section className="py-14 md:py-18">
        <div className="container-wide section-padding">
          <h2 className="text-2xl md:text-3xl font-bold mb-8">Billing policies</h2>
          <div className="grid sm:grid-cols-2 gap-6 max-w-4xl">
            <div className="flex gap-4">
              <CreditCard className="w-6 h-6 shrink-0" style={{ color: "var(--color-tfa-navy)" }} />
              <div>
                <h3 className="font-semibold mb-1">Payment methods</h3>
                <p className="text-sm text-muted-foreground">
                  We accept bank transfer, credit card (Visa, Mastercard), and BPAY. Trust account deposits
                  may be required for ongoing matters.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <Clock className="w-6 h-6 shrink-0" style={{ color: "var(--color-tfa-navy)" }} />
              <div>
                <h3 className="font-semibold mb-1">Billing frequency</h3>
                <p className="text-sm text-muted-foreground">
                  Fixed-fee matters are invoiced at agreed milestones. Hourly matters are invoiced monthly
                  with detailed time entries. All invoices include 14-day payment terms.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <DollarSign className="w-6 h-6 shrink-0" style={{ color: "var(--color-tfa-navy)" }} />
              <div>
                <h3 className="font-semibold mb-1">Payment plans</h3>
                <p className="text-sm text-muted-foreground">
                  Payment plans may be available for eligible clients. Please discuss this during your
                  initial consultation.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <FileText className="w-6 h-6 shrink-0" style={{ color: "var(--color-tfa-navy)" }} />
              <div>
                <h3 className="font-semibold mb-1">Legal aid</h3>
                <p className="text-sm text-muted-foreground">
                  Legal aid may be available for certain individual matters depending on your financial
                  circumstances and the nature of your matter. We can help you assess eligibility.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-20" style={{ backgroundColor: "var(--color-tfa-cream)" }}>
        <div className="container-wide section-padding text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">Get a clear picture of costs</h2>
          <p className="text-muted-foreground text-lg mb-8 max-w-xl mx-auto">
            Start with a complimentary consultation. We will assess your matter and provide transparent
            fee estimates before you commit to anything.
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
