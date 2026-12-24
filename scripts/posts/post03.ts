import { rich, code, link, type Post } from "./blocks.ts";

export const post03: Post = {
  id: "why-typescript",
  title: "TypeScript: what it gives you and what it does not",
  excerpt:
    "Types catch mistakes before the page runs. Learn the few you use daily, and where TypeScript cannot protect you.",
  category: "javascript",
  tags: ["typescript", "javascript", "tooling"],
  author: "theo-alvarez",
  related: ["discriminated-unions-content-blocks", "connecting-to-an-api"],
  difficulty: "beginner",
  readingTime: 3,
  eyecatch: true,
  featured: true,
  body: [
    rich(
      "<p>JavaScript lets you make a mistake and tells you about it later, usually while a real person is using the page. TypeScript is JavaScript plus labels that say what each value is. A checker reads the labels and points out mistakes while you type.</p><h2>The problem it solves</h2>",
    ),
    code(
      "js",
      "function formatTitle(post) {\n  return post.titel.toUpperCase(); // typo: titel\n}\n// JavaScript runs this and crashes:\n// Cannot read properties of undefined",
      "plain.js",
    ),
    code(
      "ts",
      "type Post = { title: string; readingTime: number };\n\nfunction formatTitle(post: Post): string {\n  return post.titel.toUpperCase();\n  // Error before running: Property 'titel' does not exist.\n}",
      "typed.ts",
    ),
    rich(
      "<h2>What you get</h2><ul><li><strong>Earlier errors</strong>: typos and missing values show up in the editor.</li><li><strong>Autocomplete</strong>: type <code>post.</code> and see the real fields.</li><li><strong>Safe changes</strong>: rename a field and the checker lists every place that must change.</li><li><strong>Notes that stay true</strong>: a type describes the data, and unlike a comment it is checked.</li></ul><h2>The types you use every day</h2>",
    ),
    code(
      "ts",
      'let title: string = "Hello";\nlet count: number = 3;\nlet draft: boolean = false;\nlet tags: string[] = ["css", "react"];\n\ntype Author = {\n  name: string;\n  bio?: string; // ? means it may be missing\n};\n\n// A union: one of these exact words and nothing else.\ntype Level = "beginner" | "intermediate" | "advanced";\n\n// Either a post or nothing. You must check before using it.\ntype MaybeAuthor = Author | null;',
      "basics.ts",
    ),
    rich(
      "<p>You often do not need to write a type. In <code>const count = 3</code> TypeScript already knows it is a number. This is called <strong>inference</strong>. Write types at the edges: function inputs, data from outside, and props.</p><h2>Typing React props</h2>",
    ),
    code(
      "tsx",
      'type CardProps = {\n  title: string;\n  minutes: number;\n};\n\nexport function Card({ title, minutes }: CardProps) {\n  return (\n    <article>\n      <h2>{title}</h2>\n      <p>{minutes} min read</p>\n    </article>\n  );\n}\n\n// <Card title="Hi" />  is an error: minutes is missing.',
      "Card.tsx",
    ),
    rich(
      "<h2>Narrowing</h2><p>When a value can be more than one thing, you check which one it is. Inside the check, TypeScript knows.</p>",
    ),
    code(
      "ts",
      'function show(author: Author | null) {\n  if (!author) return "Unknown writer";\n  return author.name; // here it must be an Author\n}',
    ),
    rich(
      '<h2>What TypeScript does not do</h2><p>Types are removed before the code runs. They cannot check data that arrives while the site is running: an API reply, a form, a web address. Writing <code>as Post</code> does not make something a post. For outside data, check it with real code.</p><h2>Avoid any</h2><p><code>any</code> turns checking off for that value and for everything you take out of it. If you do not know a type yet, use <code>unknown</code>. It makes you check before you use it.</p><h2>Turn on strict</h2><p>Set <code>"strict": true</code> in <code>tsconfig.json</code>. Without it, <code>null</code> slips through almost everywhere, and that is where most crashes come from.</p>',
    ),
    link(
      "TypeScript Handbook",
      "https://www.typescriptlang.org/docs/handbook/intro.html",
      "The official guide, from basic types onwards.",
    ),
  ],
};
