"use client";

import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { AIIntakeWidget } from "@/components/ai-widgets/ai-intake";
import { DocumentTriageWidget } from "@/components/ai-widgets/document-triage";
import { AppointmentPrepWidget } from "@/components/ai-widgets/appointment-prep";
import { ContractReviewWidget } from "@/components/ai-widgets/contract-review";
import {
  Bot,
  Shield,
  ShieldCheck,
  Lock,
  FileText,
  ClipboardList,
  Scale,
  MessageSquare,
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function AIServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="py-16 md:py-24" style={{ backgroundColor: "var(--color-tfa-cream)" }}>
        <div className="container-wide section-padding">
          <div className="max-w-3xl mx-auto text-center">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Bot className="size-8" style={{ color: "var(--color-tfa-sage)" }} />
              <Badge
                className="text-sm px-3 py-1"
                style={{ backgroundColor: "var(--color-tfa-sage)", color: "white" }}
              >
                Beta
              </Badge>
            </div>
            <h1 className="text-3xl md:text-5xl font-bold mb-6" style={{ color: "var(--color-tfa-navy)" }}>
              TFA Assist
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-4">
              AI-powered tools to help you prepare for your legal consultation.
              Our technology assists with intake, document triage, and appointment preparation -
              so you can make the most of your time with a lawyer.
            </p>
            <p className="text-base text-muted-foreground mb-8">
              Every AI output is reviewed by a qualified lawyer. Nothing here constitutes legal advice.
              These tools are designed to help you organise your thoughts and documents before your consultation.
            </p>

            {/* Trust points */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-2xl mx-auto">
              <div
                className="flex items-center gap-3 rounded-lg p-4"
                style={{ backgroundColor: "white" }}
              >
                <ShieldCheck className="size-6 shrink-0" style={{ color: "var(--color-tfa-sage)" }} />
                <span className="text-sm font-medium text-left" style={{ color: "var(--color-tfa-navy)" }}>
                  All outputs reviewed by a qualified lawyer
                </span>
              </div>
              <div
                className="flex items-center gap-3 rounded-lg p-4"
                style={{ backgroundColor: "white" }}
              >
                <Shield className="size-6 shrink-0" style={{ color: "var(--color-tfa-sage)" }} />
                <span className="text-sm font-medium text-left" style={{ color: "var(--color-tfa-navy)" }}>
                  No legal advice provided by AI
                </span>
              </div>
              <div
                className="flex items-center gap-3 rounded-lg p-4"
                style={{ backgroundColor: "white" }}
              >
                <Lock className="size-6 shrink-0" style={{ color: "var(--color-tfa-sage)" }} />
                <span className="text-sm font-medium text-left" style={{ color: "var(--color-tfa-navy)" }}>
                  Your data is not stored or shared
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Widgets Section */}
      <section className="py-16 md:py-20">
        <div className="container-wide section-padding">
          <div className="max-w-3xl mx-auto">
            <h2
              className="text-2xl md:text-3xl font-bold text-center mb-2"
              style={{ color: "var(--color-tfa-navy)" }}
            >
              Try Our AI Tools
            </h2>
            <p className="text-center text-muted-foreground mb-8">
              Select a tool below to get started. All tools run locally in your browser - no data is sent to external servers.
            </p>

            <Tabs defaultValue="intake" className="w-full">
              <TabsList className="w-full grid grid-cols-2 md:grid-cols-4 h-auto gap-1 bg-muted p-1">
                <TabsTrigger value="intake" className="text-xs md:text-sm gap-1 py-2">
                  <MessageSquare className="size-3.5 hidden md:block" />
                  Intake
                </TabsTrigger>
                <TabsTrigger value="triage" className="text-xs md:text-sm gap-1 py-2">
                  <FileText className="size-3.5 hidden md:block" />
                  Doc Triage
                </TabsTrigger>
                <TabsTrigger value="prep" className="text-xs md:text-sm gap-1 py-2">
                  <ClipboardList className="size-3.5 hidden md:block" />
                  Appt Prep
                </TabsTrigger>
                <TabsTrigger value="contract" className="text-xs md:text-sm gap-1 py-2">
                  <Scale className="size-3.5 hidden md:block" />
                  Contract
                </TabsTrigger>
              </TabsList>

              <TabsContent value="intake" className="mt-6">
                <div className="mb-4">
                  <h3 className="text-lg font-semibold" style={{ color: "var(--color-tfa-navy)" }}>
                    AI Intake Assistant
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Describe your legal situation and get a structured summary with suggested documents to prepare
                    and recommended next steps.
                  </p>
                </div>
                <AIIntakeWidget />
              </TabsContent>

              <TabsContent value="triage" className="mt-6">
                <div className="mb-4">
                  <h3 className="text-lg font-semibold" style={{ color: "var(--color-tfa-navy)" }}>
                    Document Triage
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Upload or paste a document to get a suggested legal category and key questions
                    to discuss with your lawyer.
                  </p>
                </div>
                <DocumentTriageWidget />
              </TabsContent>

              <TabsContent value="prep" className="mt-6">
                <div className="mb-4">
                  <h3 className="text-lg font-semibold" style={{ color: "var(--color-tfa-navy)" }}>
                    Appointment Prep Summary
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Enter your notes about what you want to discuss, and get an organised agenda
                    with suggested questions for your consultation.
                  </p>
                </div>
                <AppointmentPrepWidget />
              </TabsContent>

              <TabsContent value="contract" className="mt-6">
                <div className="mb-4">
                  <h3 className="text-lg font-semibold" style={{ color: "var(--color-tfa-navy)" }}>
                    Business Contract Review
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Paste a contract clause or excerpt to identify potential risk flags and get
                    questions to raise with your lawyer.
                  </p>
                </div>
                <ContractReviewWidget />
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="py-12" style={{ backgroundColor: "var(--color-tfa-cream)" }}>
        <div className="container-wide section-padding">
          <div className="max-w-2xl mx-auto text-center space-y-4">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Shield className="size-5" style={{ color: "var(--color-tfa-navy)" }} />
              <h2 className="text-xl font-semibold" style={{ color: "var(--color-tfa-navy)" }}>
                Important Disclaimer
              </h2>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              TFA Assist tools are provided for informational and preparation purposes only.
              They do not provide legal advice, create a lawyer-client relationship, or replace
              consultation with a qualified legal professional. All AI-generated outputs are
              reviewed by a qualified lawyer before any action is taken on your matter.
              Your inputs are processed locally in your browser and are not stored, transmitted,
              or shared with any third party.
            </p>
            <div className="pt-4">
              <Button
                size="lg"
                style={{ backgroundColor: "var(--color-tfa-navy)" }}
                asChild
              >
                <Link href="/contact">
                  Book a consultation with a real lawyer
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
