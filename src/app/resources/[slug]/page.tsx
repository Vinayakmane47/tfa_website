import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, Calendar, Clock, User, CheckCircle2, HelpCircle } from "lucide-react";
import articles from "@/data/articles.json";

function getCategoryColor(category: string) {
  switch (category) {
    case "Individual":
      return "var(--color-tfa-blue)";
    case "Business":
      return "var(--color-tfa-sage)";
    case "Wellbeing":
      return "var(--color-tfa-warm)";
    case "AI":
      return "var(--color-tfa-navy)";
    default:
      return "var(--color-tfa-navy)";
  }
}

function formatDate(dateString: string) {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-AU", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

/**
 * Renders markdown-like content into React elements.
 * Handles ## headings, - bullet lists, **bold** text, and paragraphs.
 */
function renderContent(content: string) {
  const blocks = content.split("\n\n");
  const elements: React.ReactNode[] = [];
  let key = 0;

  let i = 0;
  while (i < blocks.length) {
    const block = blocks[i].trim();

    if (!block) {
      i++;
      continue;
    }

    // Check if the block is a heading
    if (block.startsWith("## ")) {
      const headingText = block.replace("## ", "");
      elements.push(
        <h2
          key={key++}
          className="text-xl md:text-2xl font-bold mt-8 mb-4"
          style={{ color: "var(--color-tfa-navy)" }}
        >
          {headingText}
        </h2>
      );
      i++;
      continue;
    }

    // Check if the block contains list items (lines starting with -)
    const lines = block.split("\n");
    const isListBlock = lines.every(
      (line) => line.trim().startsWith("- ") || line.trim() === ""
    );

    if (isListBlock) {
      // Collect consecutive list blocks
      const listItems: string[] = [];
      while (i < blocks.length) {
        const currentBlock = blocks[i].trim();
        const currentLines = currentBlock.split("\n");
        const allList = currentLines.every(
          (line) => line.trim().startsWith("- ") || line.trim() === ""
        );
        if (!allList) break;
        currentLines.forEach((line) => {
          const trimmed = line.trim();
          if (trimmed.startsWith("- ")) {
            listItems.push(trimmed.substring(2));
          }
        });
        i++;
      }
      elements.push(
        <ul key={key++} className="list-disc list-inside space-y-2 mb-4 text-muted-foreground leading-relaxed">
          {listItems.map((item, idx) => (
            <li key={idx} dangerouslySetInnerHTML={{ __html: processBold(item) }} />
          ))}
        </ul>
      );
      continue;
    }

    // Check if block has numbered items (1. 2. etc)
    const isNumberedList = lines.every(
      (line) => /^\d+\.\s/.test(line.trim()) || line.trim() === ""
    );

    if (isNumberedList) {
      const listItems: string[] = [];
      lines.forEach((line) => {
        const trimmed = line.trim();
        const match = trimmed.match(/^\d+\.\s(.+)/);
        if (match) {
          listItems.push(match[1]);
        }
      });
      elements.push(
        <ol key={key++} className="list-decimal list-inside space-y-2 mb-4 text-muted-foreground leading-relaxed">
          {listItems.map((item, idx) => (
            <li key={idx} dangerouslySetInnerHTML={{ __html: processBold(item) }} />
          ))}
        </ol>
      );
      i++;
      continue;
    }

    // Default: paragraph
    elements.push(
      <p
        key={key++}
        className="text-muted-foreground leading-relaxed mb-4"
        dangerouslySetInnerHTML={{ __html: processBold(block.replace(/\n/g, " ")) }}
      />
    );
    i++;
  }

  return elements;
}

/**
 * Processes **bold** markers within a string, returning HTML.
 */
function processBold(text: string): string {
  return text.replace(/\*\*(.+?)\*\*/g, "<strong class='text-foreground font-semibold'>$1</strong>");
}

export function generateStaticParams() {
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);

  if (!article) {
    return { title: "Article Not Found" };
  }

  return {
    title: article.title,
    description: article.excerpt,
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);

  if (!article) {
    notFound();
  }

  return (
    <>
      {/* Hero / Header */}
      <section
        className="py-12 md:py-20"
        style={{ backgroundColor: "var(--color-tfa-cream)" }}
      >
        <div className="container-wide section-padding">
          <div className="max-w-3xl">
            {/* Back link */}
            <Link
              href="/resources"
              className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:underline mb-6"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Resources
            </Link>

            {/* Category Badge */}
            <Badge
              className="mb-4 border-0"
              style={{
                backgroundColor: `${getCategoryColor(article.category)}15`,
                color: getCategoryColor(article.category),
              }}
            >
              {article.category}
            </Badge>

            {/* Title */}
            <h1 className="text-3xl md:text-4xl font-bold mb-6 leading-tight">
              {article.title}
            </h1>

            {/* Meta line */}
            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <User className="w-4 h-4" />
                {article.author}
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4" />
                {formatDate(article.date)}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="w-4 h-4" />
                {article.readingTime}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Article Body */}
      <section className="py-14 md:py-18">
        <div className="container-wide section-padding">
          <div className="max-w-3xl">
            {/* Key Takeaways */}
            <Card className="border-0 shadow-md mb-10">
              <CardContent className="p-6">
                <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <CheckCircle2
                    className="w-5 h-5"
                    style={{ color: "var(--color-tfa-sage)" }}
                  />
                  Key takeaways
                </h2>
                <ul className="space-y-2">
                  {article.keyTakeaways.map((takeaway, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-sm text-muted-foreground leading-relaxed"
                    >
                      <span
                        className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0"
                        style={{ backgroundColor: "var(--color-tfa-sage)" }}
                      />
                      {takeaway}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Article Content */}
            <div className="prose-custom">{renderContent(article.content)}</div>

            {/* Common Questions */}
            {article.commonQuestions && article.commonQuestions.length > 0 && (
              <div className="mt-12 pt-10 border-t">
                <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
                  <HelpCircle
                    className="w-5 h-5"
                    style={{ color: "var(--color-tfa-blue)" }}
                  />
                  Common questions
                </h2>
                <div className="space-y-6">
                  {article.commonQuestions.map((faq, idx) => (
                    <div key={idx}>
                      <h3 className="font-semibold mb-2">{faq.q}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {faq.a}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* CTA Block */}
            <Card
              className="mt-12 border-0 shadow-lg"
              style={{ backgroundColor: "var(--color-tfa-navy)" }}
            >
              <CardContent className="p-8 text-center">
                <h2 className="text-xl md:text-2xl font-bold text-white mb-3">
                  Need help with this topic?
                </h2>
                <p className="text-white/80 mb-6 max-w-lg mx-auto">
                  Book a complimentary consultation with our team. We will
                  listen to your situation and provide clear, practical advice
                  on your options.
                </p>
                <Button
                  asChild
                  size="lg"
                  className="bg-white hover:bg-white/90"
                  style={{ color: "var(--color-tfa-navy)" }}
                >
                  <Link href="/contact">Book a Consultation</Link>
                </Button>
              </CardContent>
            </Card>

            {/* Disclaimer */}
            <p className="mt-8 text-xs text-muted-foreground leading-relaxed">
              <strong>Disclaimer:</strong> This article is intended as general
              information only and does not constitute legal advice. Every
              situation is different. If you need advice specific to your
              circumstances, please contact TFA Legal for a consultation.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
