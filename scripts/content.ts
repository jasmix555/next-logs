// Categories, tags, authors, settings and photos. Posts live in ./posts.
import { posts } from "./posts/index.ts";

export { posts };
export type { Block, Post } from "./posts/blocks.ts";

export const categories = [
  {
    id: "react",
    name: "React",
    description: "Components, rendering and the mental models behind them.",
    color: "slate",
  },
  {
    id: "nextjs",
    name: "Next.js",
    description: "Routing, data fetching and caching in the App Router.",
    color: "green",
  },
  {
    id: "css",
    name: "CSS",
    description:
      "Layout, typography and the parts of the cascade worth knowing.",
    color: "amber",
  },
  {
    id: "design-systems",
    name: "Design Systems",
    description: "Tokens, scales and components that teams can share.",
    color: "red",
  },
  {
    id: "accessibility",
    name: "Accessibility",
    description: "Building interfaces that work for everyone.",
    color: "green",
  },
  {
    id: "javascript",
    name: "JavaScript",
    description:
      "The language underneath: data, waiting and TypeScript on top.",
    color: "amber",
  },
  {
    id: "git",
    name: "Git",
    description: "Saving history, working in branches and sharing code.",
    color: "slate",
  },
] as const;

export const tags = [
  ["react", "React"],
  ["nextjs", "Next.js"],
  ["typescript", "TypeScript"],
  ["css", "CSS"],
  ["tailwind", "Tailwind CSS"],
  ["a11y", "Accessibility"],
  ["performance", "Performance"],
  ["design-tokens", "Design tokens"],
  ["motion", "Motion"],
  ["typography", "Typography"],
  ["testing", "Testing"],
  ["tooling", "Tooling"],
  ["javascript", "JavaScript"],
  ["html", "HTML"],
  ["git", "Git"],
] as const;

export const authors = [
  {
    id: "mira-tanaka",
    name: "Mira Tanaka",
    role: "Design Engineer",
    bio: "Works between Figma and the browser. Cares about type, spacing and the last ten percent. (Fictional author.)",
  },
  {
    id: "theo-alvarez",
    name: "Theo Alvarez",
    role: "Frontend Engineer",
    bio: "Writes about React and Next.js, mostly after breaking something in production. (Fictional author.)",
  },
  {
    id: "priya-nair",
    name: "Priya Nair",
    role: "Accessibility Specialist",
    bio: "Tests with a keyboard first and a mouse second. (Fictional author.)",
  },
];

export const siteSettings = {
  siteName: "Next Logs",
  description:
    "Notes on frontend and design engineering: React, Next.js, CSS and the details between them.",
  heroTitle: "Notes from the space between design and code",
  heroText:
    "Practical writing on React, CSS and design systems, with the reasoning left in.",
  featured: [
    "server-components-mental-model",
    "nextjs-16-caching",
    "design-tokens-tailwind-v4",
  ],
};

// Image sources. Unsplash License: https://unsplash.com/license
export const photos: Record<string, { id: string; by: string }> = {
  "og-default": { id: "1461749280684-dccba630e2f6", by: "Ilya Pavlov" },
  "server-components-mental-model": {
    id: "1558494949-ef010cbdcc31",
    by: "Taylor Vick",
  },
  "boring-spacing-scale": {
    id: "1550985543-49bee3167284",
    by: "William Warby",
  },
  "nextjs-16-caching": { id: "1695668548342-c0c1ad479aee", by: "Kevin Ache" },
  "container-queries": { id: "1491183672482-d0af0e44929d", by: "Ev" },
  "discriminated-unions-content-blocks": {
    id: "1633469924738-52101af51d87",
    by: "Sen",
  },
  "focus-visible": { id: "1587829741301-dc798b83add3", by: "Clay Banks" },
  "stacking-contexts": {
    id: "1633412802994-5c058f151b66",
    by: "Sunder Muthukumaran",
  },
  "design-tokens-tailwind-v4": {
    id: "1638802538115-041e14d28d6a",
    by: "Karl Abuid",
  },
  "readable-line-height": {
    id: "1609605348579-3123e3d40eb8",
    by: "Brett Jordan",
  },
  "testing-what-users-see": {
    id: "1586769852836-bc069f19e1b6",
    by: "Markus Winkler",
  },
  "view-transitions-notes": {
    id: "1621948902786-8572b7911e19",
    by: "Marcel Strauß",
  },
  "connecting-to-an-api": {
    id: "1534972195531-d756b9bfa9f2",
    by: "Fotis Fotopoulos",
  },
  "feature-folder-structure": {
    id: "1498050108023-c5249f4df085",
    by: "Christopher Gower",
  },
  "why-typescript": {
    id: "1607799279861-4dd421887fb3",
    by: "Mohammad Rahmani",
  },
  "javascript-async-await": {
    id: "1515879218367-8466d910aaa4",
    by: "Chris Ried",
  },
  "semantic-html": { id: "1542831371-29b0f74f9713", by: "Florian Olivo" },
  "react-state-and-rendering": {
    id: "1619410283995-43d9134e7656",
    by: "Juanjo Jaramillo",
  },
  "flexbox-and-grid": {
    id: "1605379399642-870262d3d051",
    by: "Fotis Fotopoulos",
  },
  "animation-motion-gsap": { id: "1550439062-609e1531270e", by: "Max Duzij" },
  "git-push-pull-fetch": {
    id: "1571171637578-41bc2dd41cd2",
    by: "Fotis Fotopoulos",
  },
  "git-branches": { id: "1484417894907-623942c8ee29", by: "Emile Perron" },
  "git-commit-rules": {
    id: "1587620962725-abab7fe55159",
    by: "James Harrison",
  },
};
