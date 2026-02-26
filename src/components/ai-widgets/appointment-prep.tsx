"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Bot, Shield, Send, Loader2 } from "lucide-react";

interface PrepResult {
  agenda: string[];
  questions: string[];
}

function buildPrep(input: string): PrepResult {
  const lines = input
    .split(/[\n,;.]+/)
    .map((l) => l.trim())
    .filter((l) => l.length > 3);

  const agenda =
    lines.length > 0
      ? lines.map((line) => line.charAt(0).toUpperCase() + line.slice(1))
      : [
          "Discuss the background and current situation",
          "Clarify immediate priorities and concerns",
          "Review any relevant documents or evidence",
          "Identify potential options and strategies",
          "Agree on next steps and timeline",
        ];

  const questions = [
    "What is the best possible outcome I can realistically expect?",
    "What is the likely timeline for resolving this matter?",
    "What are the estimated costs and fee structure?",
    "Are there any risks or downsides I should be aware of?",
    "What information or documents do you need from me?",
    "Is there anything I should avoid doing while this is being handled?",
  ];

  return { agenda, questions };
}

export function AppointmentPrepWidget() {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<PrepResult | null>(null);

  const handleSubmit = () => {
    if (!input.trim()) return;
    setLoading(true);
    setTimeout(() => {
      setResult(buildPrep(input));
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
              Enter your bullet-point notes about what you want to discuss at your appointment.
              We will organise them into a structured agenda with suggested questions.
            </p>
            <Textarea
              placeholder={"E.g.\n- Need to discuss parenting arrangements\n- Worried about property settlement timeline\n- Want to understand my rights regarding the house\n- Ask about costs"}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="min-h-[140px]"
            />
            <Button
              onClick={handleSubmit}
              disabled={!input.trim()}
              className="w-full"
              style={{ backgroundColor: "var(--color-tfa-navy)" }}
            >
              <Send className="size-4" />
              Prepare my agenda
            </Button>
          </>
        )}

        {loading && (
          <div className="flex flex-col items-center justify-center py-12 gap-3">
            <Loader2 className="size-8 animate-spin" style={{ color: "var(--color-tfa-sage)" }} />
            <p className="text-sm text-muted-foreground">Preparing your agenda...</p>
          </div>
        )}

        {result && !loading && (
          <div className="space-y-4">
            <div className="rounded-lg p-4 space-y-4" style={{ backgroundColor: "var(--color-tfa-cream)" }}>
              <div>
                <h4 className="font-semibold text-sm mb-2" style={{ color: "var(--color-tfa-navy)" }}>
                  Your Organised Agenda
                </h4>
                <ol className="text-sm space-y-1.5 list-decimal pl-5">
                  {result.agenda.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ol>
              </div>

              <div className="border-t pt-3">
                <h4 className="font-semibold text-sm mb-2" style={{ color: "var(--color-tfa-navy)" }}>
                  Questions to Ask Your Lawyer
                </h4>
                <ul className="text-sm space-y-1.5 list-disc pl-5 text-muted-foreground">
                  {result.questions.map((q, i) => (
                    <li key={i}>{q}</li>
                  ))}
                </ul>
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
              This agenda is generated by AI for preparation purposes only. It does not constitute legal advice.
              Your lawyer will guide the discussion during the consultation.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
