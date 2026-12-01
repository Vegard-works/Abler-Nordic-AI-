/**
 * Curated, sourced external proof points for the homepage "Why AI" section.
 * Hand-maintained editorial copy (not agent-generated content), so it lives
 * here rather than in src/content/<type>/*.md — but every claim still
 * follows the platform-wide rule: real, dated, linked sources only, never
 * a fabricated statistic or testimonial.
 */
export type WhyAiHighlight = {
  id: string;
  kicker: string;
  headline: string;
  description: string;
  sourceLabel: string;
  sourceUrl: string;
  sourceDate: string;
};

export const WHY_AI_HIGHLIGHTS: WhyAiHighlight[] = [
  {
    id: "ey-pe-survey",
    kicker: "Industry signal",
    headline: "84% of private equity funds expect AI to transform their business",
    description:
      "An EY survey of PE executives found the large majority expect a significant transformative impact from AI within their funds — not a marginal efficiency gain.",
    sourceLabel: "EY — \"How a value-led AI playbook becomes repeatable advantage\"",
    sourceUrl: "https://www.ey.com/en_se/insights/ai/how-a-value-led-ai-playbook-becomes-repeatable-advantage",
    sourceDate: "2025",
  },
  {
    id: "ifc-credit-code",
    kicker: "Directly relevant to our mandate",
    headline: "AI is already expanding credit access for underserved borrowers",
    description:
      "IFC's research on alternative data and AI-based credit scoring finds these tools are widening access to finance for first-time borrowers in emerging markets — the same population Abler Nordic's financial inclusion mandate serves.",
    sourceLabel: "IFC — \"Cracking the Credit Code: Alternative Data and AI for Financial Inclusion\"",
    sourceUrl: "https://www.ifc.org/en/insights-reports/2026/cracking-the-credit-code-alternative-data-and-ai-for-financial-inclusion",
    sourceDate: "2026",
  },
  {
    id: "bridgewater-aia-labs",
    kicker: "What a world-class fund built",
    headline: "Bridgewater runs a dedicated AI investment research lab",
    description:
      "Bridgewater Associates — one of the largest and most quantitatively rigorous investment managers in the world — built AIA Labs specifically to apply AI to investment research, feeding findings back into its core strategy.",
    sourceLabel: "Bridgewater Associates — AIA Labs",
    sourceUrl: "https://www.bridgewater.com/aia-labs",
    sourceDate: "2025",
  },
  {
    id: "hoxton-ventures-memos",
    kicker: "What one investor does, day to day",
    headline: "An investment partner used ChatGPT to help draft investment memos",
    description:
      "In 2023, Hoxton Ventures partner Rob Kniaz told TechCrunch he was using ChatGPT to help write investment memos — the same kind of task several workflows on this platform are built around. Treat this as one reported practitioner account, not a universal result.",
    sourceLabel: "TechCrunch — \"Some investors are cautiously implementing ChatGPT in their workflows\"",
    sourceUrl: "https://techcrunch.com/2023/01/10/some-investors-are-cautiously-implementing-chatgpt-in-their-workflows",
    sourceDate: "2023",
  },
];
