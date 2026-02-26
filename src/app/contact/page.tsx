"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Calendar,
  CheckCircle2,
  ShieldAlert,
  Send,
} from "lucide-react";
import locationsData from "@/data/locations.json";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [clientType, setClientType] = useState("");
  const [issueCategory, setIssueCategory] = useState("");
  const [location, setLocation] = useState("");
  const [preferredTime, setPreferredTime] = useState("");
  const [safeToContact, setSafeToContact] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    toast.success("Booking request submitted", {
      description: "We will be in touch within one business day.",
    });
  };

  const consumerCategories = [
    "Family & Parenting",
    "Family Violence",
    "Criminal Defence",
    "Wills & Estates",
    "Other (Individual)",
  ];

  const businessCategories = [
    "Commercial & Contracts",
    "Employment & Workplace",
    "Disputes & Litigation",
    "Compliance & Risk",
    "Other (Business)",
  ];

  return (
    <>
      {/* Hero */}
      <section className="py-14 md:py-20" style={{ backgroundColor: "var(--color-tfa-cream)" }}>
        <div className="container-wide section-padding">
          <div className="max-w-3xl">
            <Badge className="mb-4 bg-[var(--color-tfa-sage-light)] text-[var(--color-tfa-navy)] border-0">
              Get In Touch
            </Badge>
            <h1 className="text-3xl md:text-5xl font-bold mb-6">
              Book a complimentary consultation
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Start with a free, confidential conversation. We will listen to your situation,
              help you understand your options, and explain how we can assist. No obligation to proceed.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 md:py-18">
        <div className="container-wide section-padding">
          <div className="grid lg:grid-cols-3 gap-10">
            {/* Booking Form */}
            <div className="lg:col-span-2">
              {!submitted ? (
                <Card className="border-0 shadow-lg">
                  <CardContent className="p-6 md:p-8">
                    <h2 className="text-xl font-bold mb-6">Request a booking</h2>
                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div className="grid sm:grid-cols-2 gap-5">
                        <div className="space-y-2">
                          <Label htmlFor="firstName">First name *</Label>
                          <Input id="firstName" required placeholder="Your first name" />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="lastName">Last name *</Label>
                          <Input id="lastName" required placeholder="Your last name" />
                        </div>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-5">
                        <div className="space-y-2">
                          <Label htmlFor="email">Email *</Label>
                          <Input id="email" type="email" required placeholder="you@example.com" />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="phone">Phone *</Label>
                          <Input id="phone" type="tel" required placeholder="04XX XXX XXX" />
                        </div>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-5">
                        <div className="space-y-2">
                          <Label>Client type *</Label>
                          <Select value={clientType} onValueChange={setClientType} required>
                            <SelectTrigger>
                              <SelectValue placeholder="Select type" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="consumer">Individual / Family</SelectItem>
                              <SelectItem value="business">Business</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label>Issue category *</Label>
                          <Select value={issueCategory} onValueChange={setIssueCategory} required>
                            <SelectTrigger>
                              <SelectValue placeholder="Select category" />
                            </SelectTrigger>
                            <SelectContent>
                              {clientType === "business"
                                ? businessCategories.map((c) => (
                                    <SelectItem key={c} value={c}>{c}</SelectItem>
                                  ))
                                : consumerCategories.map((c) => (
                                    <SelectItem key={c} value={c}>{c}</SelectItem>
                                  ))}
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-5">
                        <div className="space-y-2">
                          <Label>Preferred location *</Label>
                          <Select value={location} onValueChange={setLocation} required>
                            <SelectTrigger>
                              <SelectValue placeholder="Select location" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="melbourne">Melbourne (in-person)</SelectItem>
                              <SelectItem value="brisbane">Brisbane (in-person)</SelectItem>
                              <SelectItem value="phone">Phone</SelectItem>
                              <SelectItem value="video">Video conference</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label>Preferred time</Label>
                          <Select value={preferredTime} onValueChange={setPreferredTime}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select time" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="morning">Morning (9am - 12pm)</SelectItem>
                              <SelectItem value="afternoon">Afternoon (12pm - 3pm)</SelectItem>
                              <SelectItem value="late-afternoon">Late afternoon (3pm - 5:30pm)</SelectItem>
                              <SelectItem value="flexible">Flexible</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="message">Tell us briefly about your situation</Label>
                        <Textarea
                          id="message"
                          rows={4}
                          placeholder="Please provide a brief overview so we can prepare for your consultation..."
                        />
                      </div>

                      {/* Safe contact */}
                      <div className="p-4 bg-amber-50 rounded-lg border border-amber-200">
                        <div className="flex items-start gap-3">
                          <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                          <div className="space-y-3 flex-1">
                            <p className="text-sm text-amber-800">
                              <strong>Safe contact:</strong> If you have safety concerns, please let us know
                              how and when it is safe to contact you.
                            </p>
                            <div className="flex items-start gap-2">
                              <Checkbox
                                id="safeContact"
                                checked={safeToContact}
                                onCheckedChange={(c) => setSafeToContact(c === true)}
                              />
                              <Label htmlFor="safeContact" className="text-sm text-amber-800 leading-relaxed cursor-pointer">
                                I have safety concerns - please only contact me using the method and times I have specified
                              </Label>
                            </div>
                            {safeToContact && (
                              <div className="space-y-2">
                                <Label htmlFor="safeMethod" className="text-sm text-amber-800">
                                  Safe contact method and preferred times
                                </Label>
                                <Input
                                  id="safeMethod"
                                  placeholder="e.g., Call my mobile between 10am - 2pm on weekdays only"
                                  className="bg-white"
                                />
                              </div>
                            )}
                          </div>
                        </div>
                      </div>

                      <Button type="submit" size="lg" className="w-full sm:w-auto" style={{ backgroundColor: "var(--color-tfa-navy)" }}>
                        <Send className="w-4 h-4 mr-2" />
                        Submit Booking Request
                      </Button>

                      <p className="text-xs text-muted-foreground">
                        By submitting this form, you consent to TFA Legal contacting you regarding your enquiry.
                        Your information is treated confidentially in accordance with our{" "}
                        <Link href="/privacy" className="underline">Privacy Policy</Link>.
                      </p>
                    </form>
                  </CardContent>
                </Card>
              ) : (
                <Card className="border-0 shadow-lg">
                  <CardContent className="p-8 md:p-12 text-center">
                    <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6" style={{ backgroundColor: "var(--color-tfa-sage-light)" }}>
                      <CheckCircle2 className="w-8 h-8" style={{ color: "var(--color-tfa-navy)" }} />
                    </div>
                    <h2 className="text-2xl font-bold mb-3">Booking request received</h2>
                    <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                      Thank you for reaching out. A member of our team will contact you within one
                      business day to confirm your consultation time.
                    </p>
                    <div className="bg-muted rounded-lg p-4 max-w-sm mx-auto mb-6">
                      <h3 className="font-semibold text-sm mb-2">What happens next:</h3>
                      <ul className="text-sm text-muted-foreground space-y-1.5 text-left">
                        <li className="flex items-start gap-2">
                          <span className="font-medium">1.</span>
                          <span>Our team reviews your enquiry</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="font-medium">2.</span>
                          <span>We contact you to confirm a suitable time</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="font-medium">3.</span>
                          <span>Your complimentary consultation takes place</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="font-medium">4.</span>
                          <span>You receive a summary and recommended next steps</span>
                        </li>
                      </ul>
                    </div>
                    <Button variant="outline" onClick={() => setSubmitted(false)}>
                      Submit another enquiry
                    </Button>
                  </CardContent>
                </Card>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Locations */}
              {locationsData.map((loc) => (
                <Card key={loc.city} className="border-0 shadow-md">
                  <CardContent className="p-5">
                    <h3 className="font-semibold mb-3">{loc.city}</h3>
                    <div className="space-y-2.5 text-sm text-muted-foreground">
                      <div className="flex items-start gap-2">
                        <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                        <span>{loc.address}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Phone className="w-4 h-4 shrink-0" />
                        <a href={`tel:${loc.phone.replace(/[^0-9+]/g, "")}`} className="hover:text-foreground transition-colors">
                          {loc.phone}
                        </a>
                      </div>
                      <div className="flex items-center gap-2">
                        <Mail className="w-4 h-4 shrink-0" />
                        <a href={`mailto:${loc.email}`} className="hover:text-foreground transition-colors">
                          {loc.email}
                        </a>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 shrink-0" />
                        <span>{loc.hours}</span>
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground mt-2">{loc.afterHours}</p>
                  </CardContent>
                </Card>
              ))}

              {/* Quick Contact */}
              <Card className="border-0 shadow-md" style={{ backgroundColor: "var(--color-tfa-navy)" }}>
                <CardContent className="p-5">
                  <h3 className="font-semibold text-white mb-3">Prefer to call?</h3>
                  <p className="text-sm text-white/70 mb-4">
                    Speak to our team directly during business hours.
                  </p>
                  <div className="space-y-2">
                    <Button asChild className="w-full bg-white text-[var(--color-tfa-navy)] hover:bg-white/90 font-semibold">
                      <a href="tel:+61391234567">
                        <Phone className="w-4 h-4 mr-2" />
                        Melbourne: (03) 9123 4567
                      </a>
                    </Button>
                    <Button asChild className="w-full bg-white/15 text-white border-2 border-white/40 hover:bg-white/25 font-semibold">
                      <a href="tel:+61734567890">
                        <Phone className="w-4 h-4 mr-2" />
                        Brisbane: (07) 3456 7890
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Safety Note */}
              <div className="p-4 bg-red-50 rounded-lg border border-red-200">
                <div className="flex items-start gap-3">
                  <ShieldAlert className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-red-800 mb-1">Safety information</p>
                    <p className="text-xs text-red-700 leading-relaxed">
                      If you are in immediate danger, call <strong>000</strong>. For 24/7 family
                      violence support, call <strong>1800RESPECT (1800 737 732)</strong>.
                      Lifeline: <strong>13 11 14</strong>.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
