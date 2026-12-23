// All seed content lives here. seed.ts reads it and sends it to microCMS.
// Header photos are from Unsplash (see `photos`); seed.ts draws the figures and avatars.

// A "discriminated union": `fieldId` tells TypeScript which other properties exist.
export type Block =
  | { fieldId: "richText"; content: string }
  | {
      fieldId: "codeBlock";
      filename?: string;
      language: [string];
      code: string;
    }
  | {
      fieldId: "callout";
      type: ["info" | "warning" | "tip"];
      title?: string;
      text: string;
    }
  | {
      fieldId: "imageWithCaption";
      image: string;
      alt: string;
      caption?: string;
      width: ["normal" | "wide" | "full"];
    }
  | { fieldId: "quote"; text: string; source?: string; sourceUrl?: string }
  | { fieldId: "linkCard"; title: string; url: string; description?: string };

export type Post = {
  id: string; // content ID = URL slug
  title: string;
  excerpt: string;
  category: string;
  tags: string[];
  author: string;
  related: string[];
  difficulty: "beginner" | "intermediate" | "advanced";
  readingTime: number;
  eyecatch?: boolean;
  featured?: boolean;
  draft?: boolean;
  viaUi?: boolean; // typed by hand in the admin UI; the script skips it unless --all
  body: Block[];
};

const rich = (content: string): Block => ({ fieldId: "richText", content });
const code = (language: string, source: string, filename?: string): Block => ({
  fieldId: "codeBlock",
  language: [language],
  code: source,
  filename,
});
const callout = (
  type: "info" | "warning" | "tip",
  title: string,
  text: string,
): Block => ({ fieldId: "callout", type: [type], title, text });
// `image` is a local image name here; seed.ts swaps it for the uploaded URL.
const figure = (
  image: string,
  alt: string,
  caption: string,
  width: "normal" | "wide" | "full" = "normal",
): Block => ({
  fieldId: "imageWithCaption",
  image,
  alt,
  caption,
  width: [width],
});
const quote = (text: string, source: string, sourceUrl: string): Block => ({
  fieldId: "quote",
  text,
  source,
  sourceUrl,
});
const link = (title: string, url: string, description: string): Block => ({
  fieldId: "linkCard",
  title,
  url,
  description,
});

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

export const posts: Post[] = [
  {
    id: "server-components-mental-model",
    title: "A mental model for Server Components",
    excerpt:
      "Server Components run once on the server and send their output, not their code. Start there and the rules stop feeling arbitrary.",
    category: "react",
    tags: ["react", "nextjs"],
    author: "theo-alvarez",
    related: ["nextjs-16-caching"],
    difficulty: "beginner",
    readingTime: 4,
    eyecatch: true,
    featured: true,
    viaUi: true,
    body: [
      rich(
        "<p>A Server Component runs on the server, produces UI, and is done. Its code never reaches the browser, so it cannot hold state or respond to clicks. That single fact explains most of the rules.</p><p>It also means you can read a database or call a private API directly inside the component, because nothing in it is shipped to the user.</p>",
      ),
      code(
        "tsx",
        "export default async function PostList() {\n  const posts = await getPosts(); // runs on the server only\n  return (\n    <ul>\n      {posts.map((post) => (\n        <li key={post.id}>{post.title}</li>\n      ))}\n    </ul>\n  );\n}",
        "PostList.tsx",
      ),
      callout(
        "tip",
        'Push "use client" down',
        "Mark the button that needs state, not the whole page. Everything a client file imports is bundled for the browser.",
      ),
    ],
  },
  {
    id: "boring-spacing-scale",
    title: "Why your spacing scale should be boring",
    excerpt:
      "A short, predictable scale removes hundreds of tiny decisions and makes design reviews about layout instead of pixels.",
    category: "design-systems",
    tags: ["design-tokens", "css"],
    author: "mira-tanaka",
    related: ["design-tokens-tailwind-v4"],
    difficulty: "beginner",
    readingTime: 3,
    eyecatch: true,
    viaUi: true,
    body: [
      rich(
        "<p>Pick a base of 4px and a handful of steps: 4, 8, 12, 16, 24, 32, 48, 64. When someone asks for 18px, the answer is already 16 or 24.</p><p>The value of a scale is not that the numbers are special. It is that everyone stops inventing new ones.</p>",
      ),
      figure(
        "figure-scale",
        "Eight horizontal bars, each longer than the one above",
        "The gaps between steps grow as the values get larger.",
      ),
      quote(
        "Programs must be written for people to read, and only incidentally for machines to execute.",
        "Abelson and Sussman, Structure and Interpretation of Computer Programs",
        "https://mitpress.mit.edu/9780262510875/",
      ),
      link(
        "Tailwind CSS: Theme variables",
        "https://tailwindcss.com/docs/theme",
        "How spacing and color tokens are defined in Tailwind v4.",
      ),
    ],
  },
  {
    id: "nextjs-16-caching",
    title: "Caching in Next.js 16: nothing is cached until you say so",
    excerpt:
      "The App Router used to cache by default. With Cache Components you opt in, function by function, and can point at what is stale.",
    category: "nextjs",
    tags: ["nextjs", "performance", "react"],
    author: "theo-alvarez",
    related: [
      "server-components-mental-model",
      "discriminated-unions-content-blocks",
    ],
    difficulty: "intermediate",
    readingTime: 7,
    eyecatch: true,
    featured: true,
    body: [
      rich(
        '<h2>The old default</h2><p>In earlier versions of the App Router, <code>fetch</code> results were cached unless you opted out. A page could show old data and nothing in your code explained why.</p><h2>The new default</h2><p>With Cache Components turned on, you mark what should be cached with <code>"use cache"</code>. Everything else runs when the request arrives, and Next.js asks you to wrap it in <code>Suspense</code> so the rest of the page can be sent first.</p>',
      ),
      code(
        "ts",
        'import { cacheLife, cacheTag } from "next/cache";\n\nexport async function getPosts() {\n  "use cache";\n  cacheLife("hours");\n  cacheTag("posts");\n  return fetchPostsFromCms();\n}',
        "queries.ts",
      ),
      rich(
        "<h2>Invalidating on publish</h2><p>A tag is a name you can expire later. When the CMS calls your webhook, you revalidate the tag and the next visitor gets fresh content.</p>",
      ),
      code(
        "ts",
        'import { revalidateTag } from "next/cache";\n\n// In a route handler. The second argument is required in Next.js 16.\nrevalidateTag("posts", { expire: 0 });',
        "route.ts",
      ),
      callout(
        "warning",
        "updateTag is not for webhooks",
        "updateTag only works inside Server Actions. In a route handler, use revalidateTag.",
      ),
      link(
        "Next.js: revalidateTag",
        "https://nextjs.org/docs/app/api-reference/functions/revalidateTag",
        "The official reference, including cache life profiles.",
      ),
    ],
  },
  {
    id: "container-queries",
    title: "Container queries let a card stop caring about the viewport",
    excerpt:
      "Media queries ask how wide the screen is. A component usually wants to know how wide its own slot is.",
    category: "css",
    tags: ["css", "tailwind"],
    author: "mira-tanaka",
    related: ["stacking-contexts", "readable-line-height"],
    difficulty: "intermediate",
    readingTime: 4,
    eyecatch: true,
    body: [
      rich(
        "<p>Put the same card in a sidebar and in a wide grid and a media query will treat both alike. A container query does not.</p>",
      ),
      code(
        "css",
        ".card-slot {\n  container-type: inline-size;\n}\n\n@container (min-width: 30rem) {\n  .card {\n    display: grid;\n    grid-template-columns: 10rem 1fr;\n  }\n}",
        "card.css",
      ),
      figure(
        "figure-container",
        "Two boxes of different widths, the wider one split into two columns",
        "One component, two layouts, no viewport breakpoints.",
        "wide",
      ),
      callout(
        "info",
        "A container cannot size itself from its children",
        "With inline-size containment, the width must come from the parent layout, or the box can collapse.",
      ),
    ],
  },
  {
    id: "discriminated-unions-content-blocks",
    title: "Discriminated unions: render CMS blocks without guessing",
    excerpt:
      "Give every block a shared field with a unique value and TypeScript narrows the rest for you, including the block you forgot.",
    category: "react",
    tags: ["typescript", "react"],
    author: "theo-alvarez",
    related: ["server-components-mental-model"],
    difficulty: "intermediate",
    readingTime: 5,
    eyecatch: true,
    body: [
      rich(
        "<p>A repeater field returns an array of different shapes. Each has one property in common that says which shape it is. TypeScript can use that property to narrow the type.</p>",
      ),
      code(
        "ts",
        'type Shape =\n  | { kind: "circle"; radius: number }\n  | { kind: "square"; side: number };\n\nfunction area(shape: Shape): number {\n  switch (shape.kind) {\n    case "circle":\n      return Math.PI * shape.radius ** 2;\n    case "square":\n      return shape.side ** 2;\n  }\n}',
        "shape.ts",
      ),
      callout(
        "tip",
        "Let the compiler find missing cases",
        "With a declared return type and strict mode, adding a third shape without a case is a type error.",
      ),
      link(
        "TypeScript Handbook: Narrowing",
        "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
        "Discriminated unions and exhaustiveness checking.",
      ),
    ],
  },
  {
    id: "focus-visible",
    title: "Stop removing focus outlines",
    excerpt:
      "Use :focus-visible to show a clear ring to keyboard users without flashing it on every mouse click.",
    category: "accessibility",
    tags: ["a11y", "css"],
    author: "priya-nair",
    related: ["testing-what-users-see", "reduced-motion"],
    difficulty: "beginner",
    readingTime: 3,
    eyecatch: true,
    body: [
      rich(
        "<p><code>outline: none</code> makes a site unusable for anyone navigating with a keyboard. They can press Tab, but they cannot see where they are.</p>",
      ),
      code(
        "css",
        ":focus-visible {\n  outline: 2px solid currentColor;\n  outline-offset: 2px;\n}",
      ),
      quote(
        "The power of the Web is in its universality. Access by everyone regardless of disability is an essential aspect.",
        "Tim Berners-Lee",
        "https://www.w3.org/mission/accessibility/",
      ),
      callout(
        "warning",
        "Test it",
        "Unplug your mouse and complete one task on your own site. You will find something.",
      ),
    ],
  },
  {
    id: "stacking-contexts",
    title:
      "Everything I wish I had known about CSS stacking contexts before an afternoon of raising z-index values",
    excerpt:
      "z-index only compares elements inside the same stacking context, and plenty of innocent properties create a new one.",
    category: "css",
    tags: ["css"],
    author: "mira-tanaka",
    related: ["container-queries"],
    difficulty: "advanced",
    readingTime: 6,
    eyecatch: true,
    body: [
      rich(
        "<h2>The symptom</h2><p>A dropdown with <code>z-index: 9999</code> still sits under the next section. Adding more nines changes nothing.</p><h2>The cause</h2><p>A parent created its own stacking context. The dropdown can only be ordered among its siblings inside that parent.</p><h2>Common triggers</h2><ul><li>A positioned element with a z-index other than auto</li><li>opacity below 1</li><li>Any transform or filter</li><li><code>isolation: isolate</code>, which does it on purpose</li></ul>",
      ),
      code(
        "css",
        ".modal-root {\n  isolation: isolate; /* a deliberate, visible boundary */\n}",
      ),
      link(
        "MDN: Stacking context",
        "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_positioned_layout/Stacking_context",
        "The full list of what creates one.",
      ),
    ],
  },
  {
    id: "reduced-motion",
    title: "Motion that respects reduced-motion settings",
    excerpt:
      "Some people get dizzy from movement. Their system tells you, and honouring it takes a few lines.",
    category: "accessibility",
    tags: ["motion", "a11y"],
    author: "priya-nair",
    related: ["focus-visible"],
    difficulty: "beginner",
    readingTime: 3,
    body: [
      rich(
        "<p>Operating systems offer a setting to reduce motion. Browsers expose it as a media query. Keep the information, drop the travel: a fade is usually fine where a slide is not.</p>",
      ),
      code(
        "css",
        "@media (prefers-reduced-motion: reduce) {\n  .reveal {\n    transform: none;\n    transition: opacity 200ms;\n  }\n}",
      ),
      callout(
        "info",
        "In JavaScript",
        "Animation libraries such as Motion provide a useReducedMotion hook for the same setting.",
      ),
    ],
  },
  {
    id: "design-tokens-tailwind-v4",
    title: "Design tokens in Tailwind v4 live in CSS",
    excerpt:
      "Define a color once with @theme and you get utilities and CSS variables from the same line.",
    category: "design-systems",
    tags: ["tailwind", "design-tokens", "css"],
    author: "mira-tanaka",
    related: ["boring-spacing-scale"],
    difficulty: "intermediate",
    readingTime: 5,
    eyecatch: true,
    featured: true,
    body: [
      rich(
        "<p>A token is a named decision. Tailwind v4 lets you declare those names in your stylesheet instead of a JavaScript config file.</p>",
      ),
      code(
        "css",
        '@import "tailwindcss";\n\n@theme {\n  --color-brand-500: oklch(0.62 0.19 256);\n  --font-display: "Inter", sans-serif;\n}',
        "globals.css",
      ),
      rich(
        "<p>That gives you <code>bg-brand-500</code> and <code>font-display</code> as classes, and <code>var(--color-brand-500)</code> anywhere you write plain CSS.</p>",
      ),
      callout(
        "tip",
        "Name by role when you can",
        "A token called surface survives a rebrand. A token called light-grey does not.",
      ),
    ],
  },
  {
    id: "readable-line-height",
    title: "Line height in one minute",
    excerpt:
      "Use a unitless value, give body text more room than headings, and keep lines short.",
    category: "css",
    tags: ["typography"],
    author: "mira-tanaka",
    related: [],
    difficulty: "beginner",
    readingTime: 1,
    eyecatch: true,
    body: [
      rich(
        "<p>Body text reads well around 1.6. Large headings need much less, often 1.2. Write the value without a unit so it scales with each element's font size, and cap the measure at roughly 65 characters with <code>max-width: 65ch</code>.</p>",
      ),
    ],
  },
  {
    id: "testing-what-users-see",
    title: "Test what people see, not how you built it",
    excerpt:
      "Query by role and name. Your tests survive refactors and quietly check your accessibility too.",
    category: "react",
    tags: ["testing", "tooling", "a11y"],
    author: "priya-nair",
    related: ["focus-visible"],
    difficulty: "intermediate",
    readingTime: 4,
    eyecatch: true,
    body: [
      rich(
        "<p>A test that looks for a class name breaks when you rename the class. A test that looks for a button called Save breaks when the user can no longer save.</p>",
      ),
      code(
        "tsx",
        'render(<Editor />);\nawait userEvent.click(screen.getByRole("button", { name: "Save" }));\nexpect(screen.getByRole("status")).toHaveTextContent("Saved");',
        "Editor.test.tsx",
      ),
      quote(
        "Make it work, make it right, make it fast.",
        "Kent Beck",
        "https://wiki.c2.com/?MakeItWorkMakeItRightMakeItFast",
      ),
      link(
        "Testing Library: About queries",
        "https://testing-library.com/docs/queries/about/",
        "Which query to reach for first, and why.",
      ),
    ],
  },
  {
    id: "view-transitions-notes",
    title: "View transitions: notes in progress",
    excerpt:
      "Unfinished notes on animating between pages with the View Transitions API.",
    category: "css",
    tags: ["motion", "css"],
    author: "theo-alvarez",
    related: ["reduced-motion"],
    difficulty: "advanced",
    readingTime: 2,
    eyecatch: true,
    draft: true,
    body: [
      rich(
        "<p>Draft. The browser snapshots the old state, you update the DOM, and it animates between the two. To check next: how this behaves with streamed content.</p>",
      ),
    ],
  },
];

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
};
