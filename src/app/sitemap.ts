import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.tfalegal.com.au";

  const staticPages = [
    { url: baseUrl, changeFrequency: "weekly" as const, priority: 1.0 },
    { url: `${baseUrl}/consumer`, changeFrequency: "weekly" as const, priority: 0.9 },
    { url: `${baseUrl}/consumer/family-law`, changeFrequency: "monthly" as const, priority: 0.8 },
    { url: `${baseUrl}/consumer/family-violence`, changeFrequency: "monthly" as const, priority: 0.8 },
    { url: `${baseUrl}/consumer/criminal-law`, changeFrequency: "monthly" as const, priority: 0.8 },
    { url: `${baseUrl}/consumer/wills-estates`, changeFrequency: "monthly" as const, priority: 0.8 },
    { url: `${baseUrl}/business`, changeFrequency: "weekly" as const, priority: 0.9 },
    { url: `${baseUrl}/business/commercial-contracts`, changeFrequency: "monthly" as const, priority: 0.8 },
    { url: `${baseUrl}/business/employment`, changeFrequency: "monthly" as const, priority: 0.8 },
    { url: `${baseUrl}/business/disputes`, changeFrequency: "monthly" as const, priority: 0.8 },
    { url: `${baseUrl}/business/compliance`, changeFrequency: "monthly" as const, priority: 0.8 },
    { url: `${baseUrl}/model`, changeFrequency: "monthly" as const, priority: 0.7 },
    { url: `${baseUrl}/ai`, changeFrequency: "monthly" as const, priority: 0.7 },
    { url: `${baseUrl}/team`, changeFrequency: "monthly" as const, priority: 0.7 },
    { url: `${baseUrl}/fees`, changeFrequency: "monthly" as const, priority: 0.7 },
    { url: `${baseUrl}/resources`, changeFrequency: "weekly" as const, priority: 0.8 },
    { url: `${baseUrl}/contact`, changeFrequency: "monthly" as const, priority: 0.8 },
    { url: `${baseUrl}/privacy`, changeFrequency: "yearly" as const, priority: 0.3 },
    { url: `${baseUrl}/disclaimer`, changeFrequency: "yearly" as const, priority: 0.3 },
    { url: `${baseUrl}/terms`, changeFrequency: "yearly" as const, priority: 0.3 },
  ];

  const articleSlugs = [
    "understanding-family-violence-protection-orders",
    "guide-to-parenting-orders-after-separation",
    "divorce-and-wills-what-you-need-to-know",
    "what-to-expect-criminal-court-process",
    "contract-basics-every-business-should-know",
    "steps-to-resolve-business-dispute",
  ];

  const articlePages = articleSlugs.map((slug) => ({
    url: `${baseUrl}/resources/${slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticPages, ...articlePages];
}
