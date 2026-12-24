import { rich, code, link, type Post } from "./blocks.ts";

export const post17: Post = {
  id: "readable-line-height",
  title: "Readable text: line height, line length and size",
  excerpt:
    "Use a unitless line height, give body text more room than headings, and keep lines short.",
  category: "css",
  tags: ["typography"],
  author: "mira-tanaka",
  related: ["boring-spacing-scale"],
  difficulty: "beginner",
  readingTime: 3,
  eyecatch: true,
  body: [
    rich(
      "<p>Three settings decide whether people read your text or skim past it.</p><h2>Line height</h2><p>Body text reads well around 1.6. Large headings need much less, often 1.2. Write the value without a unit so it scales with each element's font size.</p><h2>Line length</h2><p>When lines are very long, the eye loses its place on the way back. Cap the width at roughly 65 characters. The <code>ch</code> unit is about the width of one character.</p><h2>Size</h2><p>Use at least 16px for body text, and write it in rem so it follows the reader's own setting.</p>",
    ),
    code(
      "css",
      ".article {\n  font-size: 1rem;\n  line-height: 1.6;\n  max-width: 65ch;\n}\n\n.article h2 {\n  line-height: 1.2;\n}",
    ),
    rich(
      "<h2>Fluid sizes</h2><p><code>clamp(smallest, preferred, largest)</code> lets a heading grow with the screen without media queries. Keep a rem part in the middle so text zoom still works.</p>",
    ),
    code(
      "css",
      "h1 {\n  font-size: clamp(1.75rem, 1rem + 3vw, 3rem);\n  line-height: 1.15;\n  text-wrap: balance; /* even heading lines */\n}\np {\n  text-wrap: pretty; /* fewer lonely last words */\n}",
    ),
    rich(
      "<h2>Contrast</h2><p>Light grey text on white looks calm and is hard to read. For normal text aim for a contrast ratio of at least 4.5 to 1. Developer tools show it in the colour picker.</p><h2>Alignment and spacing</h2><ul><li>Align long text to the left. Centre only short lines.</li><li>Avoid justified text on the web; it makes uneven gaps.</li><li>Leave clear space between paragraphs.</li></ul><h2>Fonts</h2><p>Every font file is a download. Two families are usually enough. In Next.js, <code>next/font</code> serves them from your own site and reduces layout jumps.</p>",
    ),
    code(
      "tsx",
      'import { Geist } from "next/font/google";\n\nconst geist = Geist({ subsets: ["latin"] });',
    ),
    rich(
      "<h2>Worked example: styling an article from a CMS</h2><p>Text from a CMS arrives as plain HTML without classes, so style the elements inside one wrapper.</p>",
    ),
    code(
      "css",
      ".rich-text {\n  max-width: 65ch;\n  line-height: 1.75;\n\n  & > * + * {\n    margin-top: 1.25em; /* space between blocks */\n  }\n  & h2 {\n    font-size: 1.5rem;\n    line-height: 1.25;\n    margin-top: 2em; /* more space before a section */\n  }\n  & ul {\n    list-style: disc;\n    padding-left: 1.25em;\n  }\n}",
      "globals.css",
    ),
    rich(
      "<p>Using <code>em</code> for spacing means the gaps grow with the text. The space above a heading is bigger than below it, so the heading belongs to what follows.</p><h2>Test it</h2><ul><li>Zoom to 200 percent. Does anything get cut off?</li><li>Read on a phone. Do long words or code push the page sideways?</li><li>Look from a step back. Can you see where sections begin?</li></ul>",
    ),
    link(
      "MDN: line-height",
      "https://developer.mozilla.org/en-US/docs/Web/CSS/line-height",
      "Why unitless values are recommended.",
    ),
  ],
};
