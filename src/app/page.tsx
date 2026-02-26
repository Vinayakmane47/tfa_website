import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { LocalBusinessJsonLd } from "@/components/sections/json-ld";
import {
  Users,
  Building2,
  Shield,
  Lock,
  Heart,
  Phone,
  Calendar,
  MapPin,
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  Scale,
  Handshake,
  HeartPulse,
  Star,
  Brain,
} from "lucide-react";

const steps = [
  {
    icon: ClipboardList,
    title: "Confidential Intake",
    description:
      "We listen carefully, assess urgency, and identify both your legal needs and any wellbeing support that may help.",
  },
  {
    icon: Scale,
    title: "Strategy & Evidence",
    description:
      "Your lawyer builds a clear strategy, gathers evidence, and works with our wellbeing team if appropriate.",
  },
  {
    icon: Handshake,
    title: "Legal Action & Negotiation",
    description:
      "We pursue the best outcome through negotiation, mediation, or court representation as needed.",
  },
  {
    icon: HeartPulse,
    title: "Ongoing Support & Outcomes",
    description:
      "We see your matter through to resolution and ensure you have the support to move forward confidently.",
  },
];

const outcomes = [
  {
    title: "Parenting matter resolved in mediation",
    description:
      "A mother of two reached a workable parenting arrangement through mediation, avoiding a contested court hearing. Psychology support helped her stay focused and communicate effectively throughout the process.",
    tag: "Family Law",
  },
  {
    title: "Criminal charges withdrawn after evidence review",
    description:
      "A client facing assault charges was supported through the process. After a thorough review of the prosecution evidence, we identified critical inconsistencies that led to the charges being withdrawn.",
    tag: "Criminal Defence",
  },
  {
    title: "Business saved from non-compliant contracts",
    description:
      "A growing technology company engaged us to review their contractor agreements. We identified significant compliance gaps and delivered a complete suite of compliant contracts within two weeks.",
    tag: "Business",
  },
];

const testimonials = [
  {
    quote:
      "TFA Legal helped me through the most difficult period of my life. Having a psychologist available alongside my lawyer meant I could actually think clearly during my family law matter.",
    name: "Client A",
    context: "Family law matter, Melbourne",
  },
  {
    quote:
      "The team was professional, responsive, and genuinely caring. They explained every step of the criminal process and made sure I understood my options.",
    name: "Client B",
    context: "Criminal defence, Brisbane",
  },
  {
    quote:
      "As a small business owner, I needed contracts I could actually understand and rely on. The team delivered a complete suite of templates that I still use every week.",
    name: "Client C",
    context: "Commercial contracts, Melbourne",
  },
  {
    quote:
      "I was terrified about the intervention order process, but TFA Legal made it manageable. The safety-first approach and the counselling support made all the difference.",
    name: "Client D",
    context: "Family violence matter, Melbourne",
  },
  {
    quote:
      "We engaged TFA Legal for a compliance audit and were impressed by the thoroughness of their work. Practical, prioritised recommendations that we could act on immediately.",
    name: "Client E",
    context: "Compliance audit, Brisbane",
  },
];

export default function HomePage() {
  return (
    <>
      <LocalBusinessJsonLd />

      {/* Hero */}
      <section className="relative overflow-hidden" style={{ backgroundColor: "var(--color-tfa-navy)" }}>
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 right-20 w-96 h-96 rounded-full" style={{ background: "radial-gradient(circle, var(--color-tfa-sage) 0%, transparent 70%)" }} />
          <div className="absolute bottom-10 left-10 w-64 h-64 rounded-full" style={{ background: "radial-gradient(circle, var(--color-tfa-blue) 0%, transparent 70%)" }} />
        </div>
        <div className="container-wide section-padding relative">
          <div className="py-20 md:py-28 lg:py-36 max-w-3xl">
            <Badge variant="secondary" className="mb-6 bg-white/10 text-white/90 border-0 text-sm py-1.5 px-4">
              Melbourne &middot; Brisbane &middot; Serving all of Victoria &amp; Queensland
            </Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              Law + Psychology,{" "}
              <span style={{ color: "var(--color-tfa-sage-light)" }}>working together.</span>
            </h1>
            <p className="text-lg md:text-xl text-white/70 leading-relaxed mb-8 max-w-2xl">
              TFA Legal brings together experienced lawyers and qualified psychologists to deliver legal
              outcomes that account for the whole person. For individuals navigating personal legal
              matters, and businesses managing risk and growth.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button asChild size="lg" className="text-base" style={{ backgroundColor: "var(--color-tfa-sage)", color: "white" }}>
                <Link href="/contact">
                  <Calendar className="w-5 h-5 mr-2" />
                  Book a Complimentary Consultation
                </Link>
              </Button>
              <Button asChild size="lg" className="text-base bg-white text-[var(--color-tfa-navy)] hover:bg-white/90 font-semibold">
                <a href="tel:+61391234567">
                  <Phone className="w-5 h-5 mr-2" />
                  Call (03) 9123 4567
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Two Hub Cards */}
      <section className="container-wide section-padding -mt-8 relative z-10">
        <div className="grid md:grid-cols-2 gap-6">
          <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
            <CardContent className="p-8">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5" style={{ backgroundColor: "var(--color-tfa-sage-light)", color: "var(--color-tfa-navy)" }}>
                <Users className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-bold mb-3">For Individuals &amp; Families</h2>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Family law, family violence, criminal defence, and wills &amp; estates. With integrated
                wellbeing support to help you navigate legal challenges during difficult times.
              </p>
              <div className="space-y-2 mb-6">
                {["Family & Parenting", "Family Violence & Protection", "Criminal Defence", "Wills & Estates"].map((item) => (
                  <div key={item} className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 shrink-0" style={{ color: "var(--color-tfa-sage)" }} />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              <Button asChild style={{ backgroundColor: "var(--color-tfa-navy)" }} className="hover:opacity-90">
                <Link href="/consumer">
                  Services for Individuals
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
            <CardContent className="p-8">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5" style={{ backgroundColor: "var(--color-tfa-blue-light)", color: "white" }}>
                <Building2 className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-bold mb-3">For Businesses</h2>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Contracts, employment, disputes, and compliance. Clear, commercially-minded legal
                support to protect and grow your business.
              </p>
              <div className="space-y-2 mb-6">
                {["Commercial & Contracts", "Employment & Workplace", "Disputes & Litigation", "Compliance & Risk"].map((item) => (
                  <div key={item} className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 shrink-0" style={{ color: "var(--color-tfa-blue)" }} />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              <Button asChild style={{ backgroundColor: "var(--color-tfa-blue)" }} className="text-white hover:opacity-90">
                <Link href="/business">
                  Explore Business Services
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Trust Strip */}
      <section className="container-wide section-padding py-12">
        <div className="flex flex-wrap justify-center gap-x-10 gap-y-4 items-center">
          {[
            { icon: Brain, label: "Trauma-Informed Practice" },
            { icon: Lock, label: "Confidential & Client-First" },
            { icon: Shield, label: "Law Society Members" },
            { icon: Heart, label: "Integrated Wellbeing Support" },
            { icon: Star, label: "Evidence-Based Approach" },
          ].map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-center gap-2 text-muted-foreground">
              <Icon className="w-4 h-4" />
              <span className="text-sm font-medium">{label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20" style={{ backgroundColor: "var(--color-tfa-cream)" }}>
        <div className="container-wide section-padding">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">How it works</h2>
            <p className="text-muted-foreground text-lg">
              A clear, structured process designed to give you confidence and direction from your very first interaction.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, i) => (
              <div key={step.title} className="relative">
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm shrink-0"
                    style={{ backgroundColor: "var(--color-tfa-navy)" }}
                  >
                    {i + 1}
                  </div>
                  <step.icon className="w-5 h-5" style={{ color: "var(--color-tfa-sage)" }} />
                </div>
                <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Outcomes */}
      <section className="py-20">
        <div className="container-wide section-padding">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">What success looks like</h2>
            <p className="text-muted-foreground text-lg">
              Every matter is unique. These anonymised examples illustrate the types of outcomes our clients have achieved.
              Past outcomes do not guarantee future results.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {outcomes.map((outcome) => (
              <Card key={outcome.title} className="border-0 shadow-md">
                <CardContent className="p-7">
                  <Badge variant="secondary" className="mb-4 text-xs">{outcome.tag}</Badge>
                  <h3 className="text-lg font-semibold mb-3">{outcome.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{outcome.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
          <p className="text-xs text-center text-muted-foreground mt-8 max-w-xl mx-auto">
            These examples are illustrative and anonymised. Individual outcomes depend on the specific facts and circumstances of each matter.
            Nothing on this website constitutes legal advice or a guarantee of any particular result.
          </p>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20" style={{ backgroundColor: "var(--color-tfa-cream)" }}>
        <div className="container-wide section-padding">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">What our clients say</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.slice(0, 3).map((t) => (
              <Card key={t.name} className="border-0 shadow-md">
                <CardContent className="p-7">
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-sm leading-relaxed mb-4">&ldquo;{t.quote}&rdquo;</p>
                  <div className="text-xs text-muted-foreground">
                    <span className="font-medium text-foreground">{t.name}</span> &middot; {t.context}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="grid md:grid-cols-2 gap-6 mt-6 max-w-3xl mx-auto">
            {testimonials.slice(3).map((t) => (
              <Card key={t.name} className="border-0 shadow-md">
                <CardContent className="p-7">
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-sm leading-relaxed mb-4">&ldquo;{t.quote}&rdquo;</p>
                  <div className="text-xs text-muted-foreground">
                    <span className="font-medium text-foreground">{t.name}</span> &middot; {t.context}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Locations + CTA */}
      <section className="py-20">
        <div className="container-wide section-padding">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our locations</h2>
            <p className="text-muted-foreground text-lg">
              Offices in Melbourne and Brisbane, with phone and video consultations available Australia-wide.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto mb-12">
            {[
              { city: "Melbourne", address: "Level 12, 180 Collins Street, Melbourne VIC 3000", phone: "(03) 9123 4567" },
              { city: "Brisbane", address: "Level 8, 240 Queen Street, Brisbane QLD 4000", phone: "(07) 3456 7890" },
            ].map((loc) => (
              <Card key={loc.city} className="border-0 shadow-md">
                <CardContent className="p-7">
                  <h3 className="text-xl font-semibold mb-3">{loc.city}</h3>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <div className="flex items-start gap-2">
                      <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                      <span>{loc.address}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 shrink-0" />
                      <a href={`tel:${loc.phone.replace(/[^0-9+]/g, "")}`} className="hover:text-foreground transition-colors">{loc.phone}</a>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground mt-3">Monday - Friday: 8:30 am - 5:30 pm</p>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center">
            <Button asChild size="lg" className="text-base" style={{ backgroundColor: "var(--color-tfa-navy)" }}>
              <Link href="/contact">
                <Calendar className="w-5 h-5 mr-2" />
                Book a Complimentary Consultation
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
