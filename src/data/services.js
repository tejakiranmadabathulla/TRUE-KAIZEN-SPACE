export const SERVICES = [
  {
    id: "strategy",
    title: "Digital Marketing Strategy",
    blurb: "A clear roadmap from business goals to channels, message and budget.",
    summary:
      "We map where you are, where you want to go, and the moves that get you there — channels, message, budget and timeline in one plan.",
    points: [
      "Audience and competitor clarity",
      "Channel and budget priorities",
      "Messaging and offer framework",
      "90-day action roadmap",
    ],
  },
  {
    id: "social",
    title: "Social Media Management",
    blurb: "Consistent, on-brand presence — calendars, creative and community.",
    summary:
      "A steady, on-brand presence across the platforms that matter — content calendars, creative, posting and community care.",
    points: [
      "Content calendar and themes",
      "Creative production and posting",
      "Community replies and engagement",
      "Monthly performance reviews",
    ],
  },
  {
    id: "instagram",
    title: "Instagram Marketing",
    blurb: "Reels, carousels and stories built to stop the scroll.",
    summary:
      "Reels, carousels and Stories designed to stop the scroll and grow a real audience that cares about your brand.",
    points: [
      "Reels and carousel systems",
      "Profile and highlight strategy",
      "Hashtag and discovery playbooks",
      "Creator and collab opportunities",
    ],
  },
  {
    id: "facebook",
    title: "Facebook Marketing",
    blurb: "Page growth and content that stays visible to the right people.",
    summary:
      "Page growth and content that stays visible to the people who should see it — organic reach plus smart paid amplification.",
    points: [
      "Page setup and optimization",
      "Organic content cadence",
      "Groups and community plays",
      "Boost and reach campaigns",
    ],
  },
  {
    id: "google-ads",
    title: "Google Ads",
    blurb: "Search, Display and YouTube for people already looking for you.",
    summary:
      "Search, Display and YouTube campaigns for people already looking for what you offer — built for clicks that turn into leads.",
    points: [
      "Keyword and intent research",
      "Search and Shopping setups",
      "YouTube and Display creatives",
      "Conversion tracking and ROAS",
    ],
  },
  {
    id: "meta-ads",
    title: "Meta Ads",
    blurb: "Precise Facebook & Instagram campaigns with creative testing.",
    summary:
      "Precise Facebook and Instagram campaigns with creative testing, audience refinement and clear cost-per-result goals.",
    points: [
      "Audience and lookalike builds",
      "Creative testing frameworks",
      "Retargeting funnels",
      "Weekly optimization loops",
    ],
  },
  {
    id: "performance",
    title: "Performance Marketing",
    blurb: "Campaigns managed around leads, sales and return on spend.",
    summary:
      "Full-funnel campaigns managed around leads, sales and return on spend — not vanity metrics.",
    points: [
      "KPI and offer definition",
      "Multi-channel media plans",
      "Landing page alignment",
      "Transparent spend reporting",
    ],
  },
  {
    id: "seo",
    title: "SEO",
    blurb: "Technical, on-page and local SEO that compounds over time.",
    summary:
      "Technical, on-page and local SEO that compounds — so the right searches find you month after month.",
    points: [
      "Technical health audits",
      "On-page and content SEO",
      "Local and Maps visibility",
      "Rank and traffic tracking",
    ],
  },
  {
    id: "web",
    title: "Website Design & Development",
    blurb: "Fast, conversion-focused sites that represent your brand.",
    summary:
      "Fast, conversion-focused sites that represent your brand clearly and turn visitors into enquiries.",
    points: [
      "UX and information architecture",
      "Responsive design systems",
      "Speed and SEO foundations",
      "Forms and conversion paths",
    ],
  },
  {
    id: "branding",
    title: "Branding & Graphic Design",
    blurb: "Identity systems and assets that make you recognizable.",
    summary:
      "Identity systems and assets that make you recognizable — logo, type, color and everyday brand applications.",
    points: [
      "Logo and visual identity",
      "Brand guidelines",
      "Social and ad creatives",
      "Print and digital collateral",
    ],
  },
  {
    id: "content",
    title: "Content Marketing",
    blurb: "Useful content that builds trust and attracts customers.",
    summary:
      "Useful content that builds trust and attracts customers — blogs, videos, emails and assets that support growth.",
    points: [
      "Content strategy and pillars",
      "Blog and long-form writing",
      "Video and short-form scripts",
      "Email and nurture sequences",
    ],
  },
  {
    id: "leads",
    title: "Lead Generation",
    blurb: "Funnels and follow-up that turn attention into enquiries.",
    summary:
      "Funnels and follow-up that turn attention into enquiries — from first click to qualified conversation.",
    points: [
      "Lead magnet and offer design",
      "Landing pages and forms",
      "CRM and follow-up flows",
      "Lead quality reporting",
    ],
  },
];

export const FEATURED_SERVICE_IDS = ["strategy", "social", "performance"];

export function getService(id) {
  return SERVICES.find((s) => s.id === id) ?? null;
}

export const WHATSAPP = "918985614357";
export const EMAIL = "hello@truekaizen.com";
