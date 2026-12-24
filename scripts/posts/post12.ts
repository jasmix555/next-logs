import { rich, code, callout, link, type Post } from "./blocks.ts";

export const post12: Post = {
  id: "discriminated-unions-content-blocks",
  title: "Discriminated unions: render CMS blocks without guessing",
  excerpt:
    "Give every block a shared field with a unique value and TypeScript narrows the rest for you, including the block you forgot.",
  category: "react",
  tags: ["typescript", "react"],
  author: "theo-alvarez",
  related: ["why-typescript", "server-components-mental-model"],
  difficulty: "intermediate",
  readingTime: 3,
  eyecatch: true,
  body: [
    rich(
      "<p>This post body is a list of blocks: text, code, a quote, and so on. Each block has different fields. How does the code know which fields it may read?</p><p>Every block has one field in common that says which kind it is. In microCMS it is <code>fieldId</code>. TypeScript can use that field to <strong>narrow</strong> the type, which means work out the exact kind.</p><h2>A small example</h2>",
    ),
    code(
      "ts",
      'type Shape =\n  | { kind: "circle"; radius: number }\n  | { kind: "square"; side: number };\n\nfunction area(shape: Shape): number {\n  switch (shape.kind) {\n    case "circle":\n      return Math.PI * shape.radius ** 2;\n    case "square":\n      return shape.side ** 2;\n  }\n}',
      "shape.ts",
    ),
    rich(
      '<p>The <code>|</code> means "or". Inside <code>case "circle"</code> you can read <code>radius</code>. Reading <code>side</code> there is an error.</p><h2>Catching a forgotten case</h2><p><code>never</code> is the type with no possible values. If every kind has been handled, what is left over is <code>never</code>. If you add a new kind and forget it, something is left over and the build fails.</p>',
    ),
    code(
      "tsx",
      'function Block({ block }: { block: Block }) {\n  if (block.fieldId === "richText") return <Text html={block.content} />;\n  if (block.fieldId === "quote") return <Quote text={block.text} />;\n\n  const forgotten: never = block; // error if a kind is missing\n  return forgotten;\n}',
      "BodyRenderer.tsx",
    ),
    callout(
      "tip",
      "Let the compiler find missing cases",
      "With a declared return type and strict mode, adding a third shape without a case is a type error.",
    ),
    rich(
      "<h2>Why not one type with optional fields?</h2><p>You could put every field on one type and mark them all optional. Then TypeScript allows nonsense, such as a quote with code, and makes you check everything everywhere.</p>",
    ),
    code(
      "ts",
      '// Weak: anything goes\ntype Block = { kind: string; text?: string; code?: string };\n\n// Strong: each kind has exactly its fields\ntype Block2 =\n  | { kind: "quote"; text: string }\n  | { kind: "code"; code: string };',
    ),
    rich(
      "<h2>Another everyday use: loading states</h2><p>A request is loading, failed or done. A union makes it impossible to have data and an error at once.</p>",
    ),
    code(
      "ts",
      'type State =\n  | { status: "loading" }\n  | { status: "error"; message: string }\n  | { status: "done"; posts: Post[] };\n\nfunction label(state: State) {\n  switch (state.status) {\n    case "loading":\n      return "Loading...";\n    case "error":\n      return state.message;\n    case "done":\n      return `${state.posts.length} posts`;\n  }\n}',
    ),
    rich(
      "<p>The limit: this checks your code, not the data that arrives. If the CMS adds a new block type, the running site still needs a sensible fallback.</p>",
    ),
    link(
      "TypeScript Handbook: Narrowing",
      "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
      "Discriminated unions and exhaustiveness checking.",
    ),
  ],
};
