export type Sentiment = "positive" | "negative" | "neutral";
export type Channel =
  "app" | "email" | "twitter" | "review" | "chat" | "survey";
export type Status = "new" | "in_review" | "actioned" | "archived";

export interface FeedbackItem {
  id: string;
  customer: string;
  handle: string;
  channel: Channel;
  sentiment: Sentiment;
  theme: string;
  status: Status;
  message: string;
  date: string;
  score: number;
}

const NAMES = [
  "Ava Chen",
  "Diego Rossi",
  "Priya Patel",
  "Marcus Cole",
  "Sofia Alvarez",
  "Kenji Ito",
  "Nora Ali",
  "Jonas Weber",
  "Amelia Ford",
  "Rahul Iyer",
  "Fatima Zahra",
  "Luca Bianchi",
  "Emma Nyström",
  "Yara Haddad",
  "Theo Laurent",
  "Mei Lin",
  "Oscar Reed",
  "Isla Murphy",
  "Karim Nasser",
  "Anya Volkov",
];
const HANDLES = NAMES.map((n) => "@" + n.toLowerCase().replace(/\s+/g, ""));
const THEMES = [
  "Onboarding friction",
  "AI accuracy",
  "Pricing concerns",
  "Mobile experience",
  "Performance",
  "Integrations",
  "Notifications",
  "Dashboard UX",
  "Search quality",
  "Reports & exports",
  "Team collaboration",
  "Support response",
];
const CHANNELS: Channel[] = [
  "app",
  "email",
  "twitter",
  "review",
  "chat",
  "survey",
];
const STATUSES: Status[] = ["new", "in_review", "actioned", "archived"];
const SENTIMENTS: Sentiment[] = ["positive", "negative", "neutral"];
const MSGS = [
  "Absolutely in love with the new AI themes view — it saved my team hours this week.",
  "The onboarding flow feels a bit long. I got lost around step 4 and almost dropped off.",
  "Ask LOOP just answered a question about churn in seconds. This is magic.",
  "Mobile app crashes when I open the analytics tab on iOS 17.",
  "Would love a Slack integration that posts new negative feedback in real time.",
  "Pricing feels steep for a 5 seat team. A startup plan would help us adopt faster.",
  "The sentiment scoring is incredibly accurate compared to the tool we used before.",
  "Please add CSV export for reports — I need to share this with our CFO monthly.",
  "Search is fast but I wish I could filter by theme AND channel at the same time.",
  "Dashboard is beautiful. Feels like Linear meets Notion, in the best way.",
];

function rand<T>(a: T[], i: number): T {
  return a[i % a.length]!;
}

export const FEEDBACK: FeedbackItem[] = Array.from({ length: 42 }).map(
  (_, i) => ({
    id: `f_${1000 + i}`,
    customer: rand(NAMES, i),
    handle: rand(HANDLES, i),
    channel: rand(CHANNELS, i * 3),
    sentiment: rand(SENTIMENTS, i * 5),
    theme: rand(THEMES, i * 2),
    status: rand(STATUSES, i * 7),
    message: rand(MSGS, i),
    date: new Date(Date.now() - i * 1000 * 60 * 60 * 5).toISOString(),
    score: 55 + ((i * 13) % 45),
  }),
);

export const TREND_30D = Array.from({ length: 30 }).map((_, i) => {
  const day = new Date(Date.now() - (29 - i) * 86400000);
  const base = 40 + Math.round(Math.sin(i / 3) * 12 + i * 0.6);
  return {
    date: day.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
    volume: base + ((i * 7) % 20),
    positive: base + ((i * 5) % 18),
    negative: 10 + ((i * 3) % 14),
    neutral: 8 + ((i * 4) % 10),
  };
});

export const SENTIMENT_SPLIT = [
  { name: "Positive", value: 62, color: "#18D8C4" },
  { name: "Neutral", value: 23, color: "#94A3B8" },
  { name: "Negative", value: 15, color: "#FF5D73" },
];

export const THEME_BARS = THEMES.slice(0, 8).map((t, i) => ({
  theme: t,
  mentions: 120 - i * 12 + ((i * 17) % 15),
  growth: [24, 18, -9, 42, 6, -3, 12, 31][i]!,
}));

export const CHANNEL_SPLIT = [
  { name: "In-app", value: 38, color: "#1DE9FF" },
  { name: "Email", value: 22, color: "#18D8C4" },
  { name: "Twitter", value: 14, color: "#FF4FD8" },
  { name: "Reviews", value: 12, color: "#7CFFCB" },
  { name: "Chat", value: 9, color: "#FFC857" },
  { name: "Survey", value: 5, color: "#94A3B8" },
];

export const AI_INSIGHTS = [
  {
    title: "Mobile crashes trending up",
    detail:
      "iOS analytics tab crashes mentioned in 14 new pieces of feedback this week — up 240% vs last week.",
    severity: "high" as const,
  },
  {
    title: "Users love the Themes view",
    detail:
      "62% positive sentiment on the new AI Themes surface. Consider expanding it into a standalone report.",
    severity: "positive" as const,
  },
  {
    title: "Slack integration is the #1 ask",
    detail:
      "47 unique requests over the last 30 days across email, Twitter and reviews.",
    severity: "medium" as const,
  },
];

export const USERS = [
  {
    name: "Lena Novak",
    email: "lena@acme.com",
    role: "Admin",
    status: "Active",
    last: "Just now",
    initials: "LN",
  },
  {
    name: "Marcus Cole",
    email: "marcus@acme.com",
    role: "Product",
    status: "Active",
    last: "2 min ago",
    initials: "MC",
  },
  {
    name: "Priya Patel",
    email: "priya@acme.com",
    role: "Research",
    status: "Active",
    last: "1 hour ago",
    initials: "PP",
  },
  {
    name: "Diego Rossi",
    email: "diego@acme.com",
    role: "Engineering",
    status: "Away",
    last: "Yesterday",
    initials: "DR",
  },
  {
    name: "Ava Chen",
    email: "ava@acme.com",
    role: "Design",
    status: "Active",
    last: "3 hours ago",
    initials: "AC",
  },
  {
    name: "Jonas Weber",
    email: "jonas@acme.com",
    role: "Support",
    status: "Invited",
    last: "—",
    initials: "JW",
  },
  {
    name: "Sofia Alvarez",
    email: "sofia@acme.com",
    role: "Marketing",
    status: "Active",
    last: "5 days ago",
    initials: "SA",
  },
];

export const REPORTS = [
  {
    title: "Voice of Customer — Q4",
    author: "Lena Novak",
    date: "Dec 12, 2025",
    tag: "Executive",
    coverage: 1428,
  },
  {
    title: "Onboarding deep dive",
    author: "Priya Patel",
    date: "Dec 3, 2025",
    tag: "Research",
    coverage: 312,
  },
  {
    title: "Mobile issues weekly",
    author: "Diego Rossi",
    date: "Nov 28, 2025",
    tag: "Engineering",
    coverage: 76,
  },
  {
    title: "Pricing sentiment",
    author: "Marcus Cole",
    date: "Nov 20, 2025",
    tag: "Strategy",
    coverage: 204,
  },
  {
    title: "AI feature adoption",
    author: "Ava Chen",
    date: "Nov 12, 2025",
    tag: "Product",
    coverage: 512,
  },
];

export const NOTIFICATIONS = [
  {
    title: "New spike in negative feedback",
    detail: "iOS crashes theme — 14 new items in the last hour.",
    time: "2m",
    type: "alert" as const,
  },
  {
    title: "Weekly VoC report ready",
    detail: "Your Voice of Customer report for this week is available.",
    time: "1h",
    type: "report" as const,
  },
  {
    title: "Marcus mentioned you",
    detail: "In a comment on 'Onboarding deep dive'.",
    time: "3h",
    type: "mention" as const,
  },
  {
    title: "Ask LOOP finished analysis",
    detail: "132 new feedback items were categorized.",
    time: "6h",
    type: "ai" as const,
  },
  {
    title: "Sofia joined the workspace",
    detail: "New member accepted your invite.",
    time: "1d",
    type: "system" as const,
  },
];
