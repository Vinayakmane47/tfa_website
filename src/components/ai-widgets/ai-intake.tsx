"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Bot, Shield, Send, Loader2 } from "lucide-react";

interface IntakeResult {
  issue: string;
  goals: string;
  urgency: string;
  documents: string[];
  nextStep: string;
}

function analyseInput(input: string): IntakeResult {
  const lower = input.toLowerCase();

  const urgentWords = ["urgent", "emergency", "now", "immediately", "asap", "today", "arrested", "avo", "dvo"];
  const isUrgent = urgentWords.some((w) => lower.includes(w));

  let issue = "General legal matter";
  let documents: string[] = [
    "Any relevant correspondence",
    "Photo identification",
    "Timeline of key events",
  ];

  if (
    lower.includes("family") ||
    lower.includes("divorce") ||
    lower.includes("custody") ||
    lower.includes("parenting") ||
    lower.includes("separation") ||
    lower.includes("child") ||
    lower.includes("spouse") ||
    lower.includes("marriage")
  ) {
    issue = "Family law matter";
    documents = [
      "Marriage certificate or proof of relationship",
      "Financial disclosure documents",
      "Any existing court orders",
      "Correspondence with the other party",
    ];
  } else if (
    lower.includes("criminal") ||
    lower.includes("charge") ||
    lower.includes("offence") ||
    lower.includes("arrest") ||
    lower.includes("police") ||
    lower.includes("assault") ||
    lower.includes("bail")
  ) {
    issue = "Criminal law matter";
    documents = [
      "Charge sheet or court attendance notice",
      "Bail conditions (if applicable)",
      "Police statement or brief of evidence",
      "Any witness statements",
    ];
  } else if (
    lower.includes("business") ||
    lower.includes("contract") ||
    lower.includes("commercial") ||
    lower.includes("company") ||
    lower.includes("partnership") ||
    lower.includes("employment") ||
    lower.includes("employee")
  ) {
    issue = "Business or commercial law matter";
    documents = [
      "Relevant contract or agreement",
      "Correspondence between parties",
      "Company registration documents",
      "Financial records related to the matter",
    ];
  } else if (
    lower.includes("will") ||
    lower.includes("estate") ||
    lower.includes("probate") ||
    lower.includes("inheritance") ||
    lower.includes("deceased")
  ) {
    issue = "Wills and estates matter";
    documents = [
      "Existing will (if any)",
      "Death certificate (if applicable)",
      "Asset and liability records",
      "Details of beneficiaries or next of kin",
    ];
  } else if (
    lower.includes("property") ||
    lower.includes("lease") ||
    lower.includes("tenant") ||
    lower.includes("landlord") ||
    lower.includes("real estate")
  ) {
    issue = "Property law matter";
    documents = [
      "Lease or property agreement",
      "Title documents",
      "Relevant correspondence",
      "Inspection or condition reports",
    ];
  }

  return {
    issue,
    goals: "Understand your options and next steps",
    urgency: isUrgent ? "High" : "Standard",
    documents,
    nextStep: "Book a complimentary consultation to discuss with a lawyer",
  };
}

export function AIIntakeWidget() {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<IntakeResult | null>(null);

  const handleSubmit = () => {
    if (!input.trim()) return;
    setLoading(true);
    setTimeout(() => {
      setResult(analyseInput(input));
      setLoading(false);
    }, 1500);
  };

  const handleReset = () => {
    setInput("");
    setResult(null);
    setLoading(false);
  };

  return (
    <Card className="border-2" style={{ borderColor: "var(--color-tfa-sage)" }}>
      <CardContent className="space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bot className="size-5" style={{ color: "var(--color-tfa-navy)" }} />
            <span className="font-semibold text-sm" style={{ color: "var(--color-tfa-navy)" }}>
              TFA Assist (Beta)
            </span>
          </div>
          <Badge variant="outline" className="gap-1 text-xs border-amber-500 text-amber-700 bg-amber-50">
            <Shield className="size-3" />
            Human review required
          </Badge>
        </div>

        {!result && !loading && (
          <>
            <p className="text-sm text-muted-foreground">
              Describe your legal issue below. Our AI will create a structured summary to help
              prepare for your consultation. This is not legal advice.
            </p>
            <Textarea
              placeholder="E.g. I am going through a separation and need help with parenting arrangements for our two children..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="min-h-[120px]"
            />
            <Button
              onClick={handleSubmit}
              disabled={!input.trim()}
              className="w-full"
              style={{ backgroundColor: "var(--color-tfa-navy)" }}
            >
              <Send className="size-4" />
              Analyse my issue
            </Button>
          </>
        )}

        {loading && (
          <div className="flex flex-col items-center justify-center py-12 gap-3">
            <Loader2 className="size-8 animate-spin" style={{ color: "var(--color-tfa-sage)" }} />
            <p className="text-sm text-muted-foreground">Analysing your issue...</p>
          </div>
        )}

        {result && !loading && (
          <div className="space-y-4">
            <div className="rounded-lg p-4 space-y-3" style={{ backgroundColor: "var(--color-tfa-cream)" }}>
              <h4 className="font-semibold text-sm" style={{ color: "var(--color-tfa-navy)" }}>
                Intake Summary
              </h4>

              <div className="space-y-2 text-sm">
                <div className="flex gap-2">
                  <span className="font-medium min-w-[90px]" style={{ color: "var(--color-tfa-navy)" }}>Issue:</span>
                  <span>{result.issue}</span>
                </div>
                <div className="flex gap-2">
                  <span className="font-medium min-w-[90px]" style={{ color: "var(--color-tfa-navy)" }}>Goals:</span>
                  <span>{result.goals}</span>
                </div>
                <div className="flex gap-2">
                  <span className="font-medium min-w-[90px]" style={{ color: "var(--color-tfa-navy)" }}>Urgency:</span>
                  <Badge
                    variant={result.urgency === "High" ? "destructive" : "secondary"}
                    className="text-xs"
                  >
                    {result.urgency}
                  </Badge>
                </div>
              </div>

              <div>
                <p className="font-medium text-sm mb-1" style={{ color: "var(--color-tfa-navy)" }}>
                  Suggested documents to prepare:
                </p>
                <ul className="text-sm space-y-1 list-disc pl-5 text-muted-foreground">
                  {result.documents.map((doc, i) => (
                    <li key={i}>{doc}</li>
                  ))}
                </ul>
              </div>

              <div className="pt-2 border-t">
                <p className="font-medium text-sm" style={{ color: "var(--color-tfa-sage)" }}>
                  Next step: {result.nextStep}
                </p>
              </div>
            </div>

            <div className="flex gap-2">
              <Button onClick={handleReset} variant="outline" className="flex-1">
                Try again
              </Button>
              <Button
                className="flex-1"
                style={{ backgroundColor: "var(--color-tfa-navy)" }}
                asChild
              >
                <a href="/contact">Book consultation</a>
              </Button>
            </div>

            <p className="text-xs text-muted-foreground text-center">
              This summary is generated by AI for preparation purposes only. It does not constitute legal advice.
              A qualified lawyer will review your matter during your consultation.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
