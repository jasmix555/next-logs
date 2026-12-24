import { rich, code, callout, link, type Post } from "./blocks.ts";

export const post16: Post = {
  id: "design-tokens-tailwind-v4",
  title: "Design tokens in Tailwind v4 live in CSS",
  excerpt:
    "Define a color once with @theme and you get utilities and CSS variables from the same line.",
  category: "design-systems",
  tags: ["tailwind", "design-tokens", "css"],
  author: "mira-tanaka",
  related: ["boring-spacing-scale"],
  difficulty: "intermediate",
  readingTime: 2,
  eyecatch: true,
  featured: true,
  body: [
    rich(
      "<p>A token is a named decision. Instead of typing the same colour code in forty places, you name it once and use the name. Change it once and the whole site follows.</p><p>Tailwind v4 lets you declare those names in your stylesheet instead of a JavaScript config file.</p>",
    ),
    code(
      "css",
      '@import "tailwindcss";\n\n@theme {\n  --color-brand-500: oklch(0.62 0.19 256);\n  --font-display: "Inter", sans-serif;\n}',
      "globals.css",
    ),
    rich(
      "<p>That gives you <code>bg-brand-500</code> and <code>font-display</code> as classes, and <code>var(--color-brand-500)</code> anywhere you write plain CSS.</p><h2>Two layers</h2><p>First define raw values, then give them jobs. Components use only the job names, so a dark theme changes the values and no component changes.</p>",
    ),
    code(
      "css",
      ":root {\n  --background: #ffffff;\n  --foreground: #111111;\n}\n\n@theme inline {\n  --color-background: var(--background);\n  --color-foreground: var(--foreground);\n}",
      "globals.css",
    ),
    callout(
      "tip",
      "Name by role when you can",
      "A token called surface survives a rebrand. A token called light-grey does not.",
    ),
    rich(
      "<h2>Namespaces make utilities</h2><p>The start of the name decides which classes you get.</p><ul><li><code>--color-*</code>: <code>bg-</code>, <code>text-</code>, <code>border-</code></li><li><code>--font-*</code>: font family</li><li><code>--spacing</code>: the base step for padding, margin and gap</li><li><code>--breakpoint-*</code>: <code>sm:</code>, <code>lg:</code> and your own</li><li><code>--radius-*</code>: rounded corners</li></ul>",
    ),
    rich("<h2>Dark theme with the two layers</h2>"),
    code(
      "css",
      "@media (prefers-color-scheme: dark) {\n  :root {\n    --background: #111111;\n    --foreground: #f5f5f5;\n  }\n}",
    ),
    code(
      "tsx",
      '<div className="bg-background text-foreground">No dark: classes needed</div>',
    ),
    rich(
      "<h2>Mistakes to avoid</h2><ul><li>Writing raw values such as <code>text-[#666]</code> all over the code.</li><li>Making a token for a value used once.</li><li>Building class names from pieces, such as <code>`bg-${color}`</code>. Tailwind only finds whole class names.</li></ul>",
    ),
    rich(
      "<h2>Worked example: adding a brand colour</h2><p>A designer gives you one accent colour. Add the raw value once, give it a job name, then use the class.</p>",
    ),
    code(
      "css",
      ":root {\n  --accent: #2563eb;\n}\n\n@theme inline {\n  --color-accent: var(--accent);\n}",
    ),
    code("tsx", '<a className="text-accent hover:underline">Read more</a>'),
    rich(
      "<p>When the brand changes, you edit one line. No component is touched.</p><h2>Why inline</h2><p><code>@theme inline</code> makes the class use your variable's value where the class is applied. You need it when a theme variable points at another variable, as here, so dark mode and local overrides behave as you expect.</p><h2>How many tokens</h2><p>Start with background, text, muted text, line and one accent. That is enough for a clean blog. Add more only when a real screen needs it.</p>",
    ),
    link(
      "Tailwind CSS: Theme variables",
      "https://tailwindcss.com/docs/theme",
      "Namespaces and how utilities are generated.",
    ),
  ],
};
