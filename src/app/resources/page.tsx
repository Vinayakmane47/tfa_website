"use client";

import { useState } from "react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight, Clock, User } from "lucide-react";
import articles from "@/data/articles.json";

const categories = ["All", "Individual", "Business", "Wellbeing", "AI"] as const;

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

export default function ResourcesPage() {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const filteredArticles =
    activeCategory === "All"
      ? articles
      : articles.filter((article) => article.category === activeCategory);

  return (
    <>
      {/* Hero */}
      <section
        className="py-16 md:py-24"
        style={{ backgroundColor: "var(--color-tfa-cream)" }}
      >
        <div className="container-wide section-padding">
          <div className="max-w-3xl">
            <Badge className="mb-4 bg-[var(--color-tfa-sage-light)] text-[var(--color-tfa-navy)] border-0">
              Resources
            </Badge>
            <h1 className="text-3xl md:text-5xl font-bold mb-6">
              Resources & insights
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Practical legal information, guides, and insights from our team.
              Written in plain language to help you understand your rights and
              make informed decisions.
            </p>
          </div>
        </div>
      </section>

      {/* Category Filters + Articles */}
      <section className="py-14 md:py-18">
        <div className="container-wide section-padding">
          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2 mb-10">
            {categories.map((category) => (
              <Button
                key={category}
                variant={activeCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => setActiveCategory(category)}
                style={
                  activeCategory === category
                    ? { backgroundColor: "var(--color-tfa-navy)" }
                    : {}
                }
              >
                {category}
              </Button>
            ))}
          </div>

          {/* Articles Grid */}
          {filteredArticles.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-muted-foreground text-lg">
                No articles in this category yet. Check back soon.
              </p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredArticles.map((article) => (
                <Card
                  key={article.slug}
                  className="border-0 shadow-md hover:shadow-lg transition-shadow flex flex-col"
                >
                  <CardContent className="p-6 flex flex-col flex-1">
                    {/* Category Badge */}
                    <Badge
                      variant="outline"
                      className="mb-3 text-[11px]"
                      style={{
                        borderColor: getCategoryColor(article.category),
                        color: getCategoryColor(article.category),
                      }}
                    >
                      {article.category}
                    </Badge>

                    {/* Title */}
                    <Link
                      href={`/resources/${article.slug}`}
                      className="hover:underline"
                    >
                      <h3 className="text-lg font-semibold mb-2 leading-snug">
                        {article.title}
                      </h3>
                    </Link>

                    {/* Excerpt */}
                    <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1">
                      {article.excerpt}
                    </p>

                    {/* Meta */}
                    <div className="flex items-center gap-3 text-xs text-muted-foreground mb-4">
                      <span className="flex items-center gap-1">
                        <User className="w-3 h-3" />
                        {article.author}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {article.readingTime}
                      </span>
                      <span>{formatDate(article.date)}</span>
                    </div>

                    {/* Read Link */}
                    <Link
                      href={`/resources/${article.slug}`}
                      className="inline-flex items-center gap-1 text-sm font-medium hover:underline"
                      style={{ color: "var(--color-tfa-navy)" }}
                    >
                      Read article
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
