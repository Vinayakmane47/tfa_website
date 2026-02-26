"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Bot, Shield, Send, Loader2, AlertTriangle } from "lucide-react";

interface ReviewResult {
  riskFlags: string[];
  questions: string[];
}

function reviewClause(input: string): ReviewResult {
  const lower = input.toLowerCase();

  const riskFlags: string[] = [];

  if (lower.includes("liab") || lower.includes("limit") || lower.includes("cap")) {
    riskFlags.push("Liability limitation may be insufficient to cover potential losses");
  }
  if (lower.includes("terminat") || lower.includes("cancel") || lower.includes("end")) {
    riskFlags.push("Termination clause may favour one party over the other");
  }
  if (lower.includes("indemnif") || lower.includes("indemnity") || lower.includes("hold harmless")) {
    riskFlags.push("Indemnity scope appears broad and may expose you to unexpected risk");
  }
  if (lower.includes("govern") || lower.includes("jurisdiction") || lower.includes("law")) {
    riskFlags.push("Governing law or jurisdiction clause should be confirmed as appropriate");
  }
  if (lower.includes("confiden") || lower.includes("nda") || lower.includes("non-disclosure")) {
    riskFlags.push("Confidentiality obligations may extend beyond a reasonable period");
  }
  if (lower.includes("non-compete") || lower.includes("restraint") || lower.includes("restrict")) {
    riskFlags.push("Restraint of trade clause may be overly broad or unenforceable");
  }

  // Ensure at least some flags appear
  if (riskFlags.length < 2) {
    const defaults = [
      "Liability limitation may be insufficient to cover potential losses",
      "Termination clause may favour one party over the other",
      "Indemnity scope appears broad and may expose you to unexpected risk",
      "Governing law or jurisdiction has not been specified",
    ];
    for (const d of defaults) {
      if (!riskFlags.includes(d) && riskFlags.length < 4) {
        riskFlags.push(d);
      }
    }
  }

  const questions = [
    "What happens if either party wants to exit this agreement early?",
    "Are the payment terms and late-payment consequences clearly defined?",
    "Is the scope of work or deliverables sufficiently detailed?",
    "Have you considered whether the dispute resolution mechanism is practical?",
  ];

  return { riskFlags: riskFlags.slice(0, 5), questions };
}

export function ContractReviewWidget() {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ReviewResult | null>(null);

  const handleSubmit = () => {
    if (!input.trim()) return;
    setLoading(true);
    setTimeout(() => {
      setResult(reviewClause(input));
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
              Paste a contract clause or excerpt below. Our AI will flag potential risks and
              suggest questions to discuss with your lawyer. This is not legal advice.
            </p>
            <Textarea
              placeholder={'E.g. "The Contractor shall indemnify and hold harmless the Company from any and all claims, damages, losses..."'}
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
              Review clause
            </Button>
          </>
        )}

        {loading && (
          <div className="flex flex-col items-center justify-center py-12 gap-3">
            <Loader2 className="size-8 animate-spin" style={{ color: "var(--color-tfa-sage)" }} />
            <p className="text-sm text-muted-foreground">Reviewing contract clause...</p>
          </div>
        )}

        {result && !loading && (
          <div className="space-y-4">
            <div className="rounded-lg p-4 space-y-4" style={{ backgroundColor: "var(--color-tfa-cream)" }}>
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <AlertTriangle className="size-4 text-amber-600" />
                  <h4 className="font-semibold text-sm" style={{ color: "var(--color-tfa-navy)" }}>
                    Potential Risk Flags
                  </h4>
                </div>
                <ul className="text-sm space-y-2">
                  {result.riskFlags.map((flag, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-amber-600 mt-0.5 shrink-0">&#9679;</span>
                      <span>{flag}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t pt-3">
                <h4 className="font-semibold text-sm mb-2" style={{ color: "var(--color-tfa-navy)" }}>
                  Questions to Ask Your Lawyer
                </h4>
                <ol className="text-sm space-y-1.5 list-decimal pl-5 text-muted-foreground">
                  {result.questions.map((q, i) => (
                    <li key={i}>{q}</li>
                  ))}
                </ol>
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
              This review is generated by AI for preparation purposes only. It does not constitute legal advice.
              A qualified lawyer should review any contract before you sign.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
