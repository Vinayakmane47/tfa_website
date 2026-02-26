"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Bot, Shield, FileText, Send, Loader2 } from "lucide-react";

interface TriageResult {
  category: string;
  questions: string[];
}

function triageDocument(text: string): TriageResult {
  const lower = text.toLowerCase();

  if (lower.includes("contract") || lower.includes("agreement") || lower.includes("party") || lower.includes("clause")) {
    return {
      category: "Commercial",
      questions: [
        "Who are the parties to this agreement?",
        "What is the effective date and term of this contract?",
        "Are there any termination or renewal provisions?",
        "What are the key obligations and liabilities outlined?",
      ],
    };
  }

  if (lower.includes("will") || lower.includes("testator") || lower.includes("beneficiary") || lower.includes("estate") || lower.includes("executor")) {
    return {
      category: "Estate",
      questions: [
        "When was this will last updated?",
        "Are all beneficiaries clearly identified?",
        "Has the testator's capacity been confirmed?",
        "Are there any prior wills that may conflict?",
      ],
    };
  }

  if (lower.includes("charge") || lower.includes("offence") || lower.includes("accused") || lower.includes("criminal") || lower.includes("prosecution")) {
    return {
      category: "Criminal",
      questions: [
        "What is the date and nature of the alleged offence?",
        "Has the accused been formally charged?",
        "Are there any bail conditions currently in place?",
        "Is there a court date already scheduled?",
      ],
    };
  }

  if (lower.includes("custody") || lower.includes("parenting") || lower.includes("child") || lower.includes("family") || lower.includes("separation") || lower.includes("divorce")) {
    return {
      category: "Family",
      questions: [
        "Are there existing parenting or court orders in place?",
        "What is the current living arrangement for the children?",
        "Has mediation or family dispute resolution been attempted?",
        "Are there any safety concerns for any party?",
      ],
    };
  }

  return {
    category: "General Legal",
    questions: [
      "What is the date and context of this document?",
      "Who are the relevant parties involved?",
      "What outcome or action does this document relate to?",
      "Are there any deadlines or time-sensitive elements?",
    ],
  };
}

export function DocumentTriageWidget() {
  const [mode, setMode] = useState<"upload" | "paste">("paste");
  const [text, setText] = useState("");
  const [fileName, setFileName] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<TriageResult | null>(null);

  const handleSubmit = () => {
    const content = mode === "paste" ? text : fileName;
    if (!content.trim()) return;
    setLoading(true);
    setTimeout(() => {
      setResult(triageDocument(content));
      setLoading(false);
    }, 1500);
  };

  const handleReset = () => {
    setText("");
    setFileName("");
    setResult(null);
    setLoading(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) {
      setFileName(file.name);
    }
  };

  const handleFileClick = () => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = ".pdf,.doc,.docx,.txt";
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        setFileName(file.name);
      }
    };
    input.click();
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
              Upload a document or paste text to get a suggested category and key questions.
              This is not legal advice.
            </p>

            {/* Mode toggle */}
            <div className="flex gap-2">
              <Button
                variant={mode === "paste" ? "default" : "outline"}
                size="sm"
                onClick={() => setMode("paste")}
                style={mode === "paste" ? { backgroundColor: "var(--color-tfa-navy)" } : {}}
              >
                Paste text
              </Button>
              <Button
                variant={mode === "upload" ? "default" : "outline"}
                size="sm"
                onClick={() => setMode("upload")}
                style={mode === "upload" ? { backgroundColor: "var(--color-tfa-navy)" } : {}}
              >
                Upload file
              </Button>
            </div>

            {mode === "paste" ? (
              <Textarea
                placeholder="Paste the document text here..."
                value={text}
                onChange={(e) => setText(e.target.value)}
                className="min-h-[120px]"
              />
            ) : (
              <div
                onDrop={handleDrop}
                onDragOver={(e) => e.preventDefault()}
                onClick={handleFileClick}
                className="border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors hover:border-tfa-sage hover:bg-tfa-cream/50"
                style={{ borderColor: fileName ? "var(--color-tfa-sage)" : undefined }}
              >
                <FileText className="size-8 mx-auto mb-2 text-muted-foreground" />
                {fileName ? (
                  <p className="text-sm font-medium" style={{ color: "var(--color-tfa-navy)" }}>
                    {fileName}
                  </p>
                ) : (
                  <p className="text-sm text-muted-foreground">
                    Drop a file here or click to select
                  </p>
                )}
                <p className="text-xs text-muted-foreground mt-1">
                  Demo only - file content is not read or stored
                </p>
              </div>
            )}

            <Button
              onClick={handleSubmit}
              disabled={mode === "paste" ? !text.trim() : !fileName.trim()}
              className="w-full"
              style={{ backgroundColor: "var(--color-tfa-navy)" }}
            >
              <Send className="size-4" />
              Analyse document
            </Button>
          </>
        )}

        {loading && (
          <div className="flex flex-col items-center justify-center py-12 gap-3">
            <Loader2 className="size-8 animate-spin" style={{ color: "var(--color-tfa-sage)" }} />
            <p className="text-sm text-muted-foreground">Analysing document...</p>
          </div>
        )}

        {result && !loading && (
          <div className="space-y-4">
            <div className="rounded-lg p-4 space-y-3" style={{ backgroundColor: "var(--color-tfa-cream)" }}>
              <h4 className="font-semibold text-sm" style={{ color: "var(--color-tfa-navy)" }}>
                Triage Result
              </h4>

              <div className="flex items-center gap-2">
                <span className="font-medium text-sm" style={{ color: "var(--color-tfa-navy)" }}>
                  Suggested category:
                </span>
                <Badge style={{ backgroundColor: "var(--color-tfa-sage)", color: "white" }}>
                  {result.category}
                </Badge>
              </div>

              <div>
                <p className="font-medium text-sm mb-2" style={{ color: "var(--color-tfa-navy)" }}>
                  Key questions to consider:
                </p>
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
              This categorisation is generated by AI for preparation purposes only. It does not constitute legal advice.
              A qualified lawyer will review your document during your consultation.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
