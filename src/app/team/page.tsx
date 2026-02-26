import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import teamData from "@/data/team.json";
import {
  Calendar,
  Globe,
  CheckCircle2,
  User,
  Clock,
  Lock,
  MessageSquare,
  BookOpen,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Our Team",
  description:
    "Meet the TFA Legal team - experienced lawyers, registered psychologists, and client care professionals committed to integrated legal and wellbeing support.",
};

const standards = [
  {
    icon: Clock,
    title: "Responsiveness",
    description: "We respond to all client communications within one business day. Urgent matters receive same-day attention.",
  },
  {
    icon: Lock,
    title: "Confidentiality",
    description: "All client information is treated with the highest level of confidentiality, protected by legal professional privilege and professional ethical obligations.",
  },
  {
    icon: MessageSquare,
    title: "Respectful Communication",
    description: "We communicate clearly, honestly, and respectfully. We explain legal concepts in plain language and keep you informed at every stage.",
  },
  {
    icon: BookOpen,
    title: "Evidence-Based Approach",
    description: "Our legal strategies and wellbeing interventions are grounded in evidence and professional best practice, not guesswork.",
  },
];

function getTypeColor(type: string) {
  switch (type) {
    case "lawyer": return "var(--color-tfa-blue)";
    case "wellbeing": return "var(--color-tfa-sage)";
    case "coordinator": return "var(--color-tfa-warm)";
    default: return "var(--color-tfa-navy)";
  }
}

function getTypeLabel(type: string) {
  switch (type) {
    case "lawyer": return "Legal";
    case "wellbeing": return "Wellbeing";
    case "coordinator": return "Client Care";
    default: return "";
  }
}

export default function TeamPage() {
  return (
    <>
      {/* Hero */}
      <section className="py-16 md:py-24" style={{ backgroundColor: "var(--color-tfa-cream)" }}>
        <div className="container-wide section-padding">
          <div className="max-w-3xl">
            <Badge className="mb-4 bg-[var(--color-tfa-sage-light)] text-[var(--color-tfa-navy)] border-0">
              Our People
            </Badge>
            <h1 className="text-3xl md:text-5xl font-bold mb-6">
              Experienced professionals, genuine care
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Our team brings together qualified lawyers, registered psychologists, and dedicated
              client care professionals. Every member of the TFA Legal team shares a commitment
              to delivering excellent legal outcomes with genuine human support.
            </p>
          </div>
        </div>
      </section>

      {/* Team Grid */}
      <section className="py-14 md:py-18">
        <div className="container-wide section-padding">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {teamData.map((member) => (
              <Card key={member.slug} className="border-0 shadow-md hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  {/* Avatar placeholder */}
                  <div className="w-20 h-20 rounded-full flex items-center justify-center mb-4" style={{ backgroundColor: `${getTypeColor(member.type)}20` }}>
                    <User className="w-8 h-8" style={{ color: getTypeColor(member.type) }} />
                  </div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-lg font-semibold">{member.name}</h3>
                  </div>
                  <p className="text-sm font-medium mb-2" style={{ color: getTypeColor(member.type) }}>
                    {member.role}
                  </p>
                  <Badge variant="outline" className="text-[10px] mb-3">{getTypeLabel(member.type)}</Badge>
                  <p className="text-xs text-muted-foreground mb-3">{member.credentials}</p>
                  {member.languages.length > 0 && (
                    <div className="flex items-center gap-1.5 mb-3">
                      <Globe className="w-3.5 h-3.5 text-muted-foreground" />
                      <span className="text-xs text-muted-foreground">{member.languages.join(", ")}</span>
                    </div>
                  )}
                  <p className="text-sm text-muted-foreground leading-relaxed mb-3">{member.bio}</p>
                  {member.specialInterests.length > 0 && (
                    <div>
                      <p className="text-xs font-medium text-muted-foreground mb-1.5">Special interests:</p>
                      <div className="flex flex-wrap gap-1.5">
                        {member.specialInterests.map((interest) => (
                          <Badge key={interest} variant="secondary" className="text-[10px]">
                            {interest}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Our Standards */}
      <section className="py-14 md:py-18" style={{ backgroundColor: "var(--color-tfa-cream)" }}>
        <div className="container-wide section-padding">
          <h2 className="text-2xl md:text-3xl font-bold mb-10">Our standards</h2>
          <div className="grid sm:grid-cols-2 gap-6 max-w-4xl">
            {standards.map((standard) => (
              <div key={standard.title} className="flex gap-4">
                <div className="shrink-0">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: "var(--color-tfa-navy)" }}>
                    <standard.icon className="w-5 h-5 text-white" />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold mb-1">{standard.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{standard.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-20">
        <div className="container-wide section-padding text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">Work with our team</h2>
          <p className="text-muted-foreground text-lg mb-8 max-w-xl mx-auto">
            Book a complimentary consultation and let us match you with the right lawyer and support team for your matter.
          </p>
          <Button asChild size="lg" style={{ backgroundColor: "var(--color-tfa-navy)" }}>
            <Link href="/contact">
              <Calendar className="w-5 h-5 mr-2" />
              Book a Consultation
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}
