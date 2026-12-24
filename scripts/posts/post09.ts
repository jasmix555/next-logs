import { rich, code, figure, quote, link, type Post } from "./blocks.ts";

export const post09: Post = {
  id: "boring-spacing-scale",
  title: "Why your spacing scale should be boring",
  excerpt:
    "A short, predictable scale removes hundreds of tiny decisions and makes design reviews about layout instead of pixels.",
  category: "design-systems",
  tags: ["design-tokens", "css"],
  author: "mira-tanaka",
  related: ["design-tokens-tailwind-v4", "flexbox-and-grid"],
  difficulty: "beginner",
  readingTime: 3,
  eyecatch: true,
  body: [
    rich(
      "<p>Pick a base of 4px and a handful of steps: 4, 8, 12, 16, 24, 32, 48, 64. When someone asks for 18px, the answer is already 16 or 24.</p><p>The value of a scale is not that the numbers are special. It is that everyone stops inventing new ones.</p><h2>Space shows what belongs together</h2><p>Things that are close look related. So put a small gap inside a group and a bigger gap between groups. A title 8px above its text and 32px below the previous section needs no line to separate them.</p>",
    ),
    figure(
      "figure-scale",
      "Eight horizontal bars, each longer than the one above",
      "The gaps between steps grow as the values get larger.",
    ),
    rich(
      "<h2>Why the steps grow</h2><p>The eye notices the difference between 4px and 8px. It hardly notices 60px against 64px. So small sizes need fine steps and large sizes need wide ones.</p><h2>Use gap, not margins on children</h2><p>Put the spacing on the parent. Then the last item has no leftover margin, and you can reuse the child anywhere.</p>",
    ),
    code(
      "css",
      ".stack {\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n}",
    ),
    rich(
      "<h2>px or rem</h2><p><code>1rem</code> equals the reader's base font size, usually 16px. Spacing in rem grows when someone makes their text bigger. Tailwind's scale works this way: <code>p-4</code> is 1rem.</p>",
    ),
    quote(
      "Programs must be written for people to read, and only incidentally for machines to execute.",
      "Abelson and Sussman, Structure and Interpretation of Computer Programs",
      "https://mitpress.mit.edu/9780262510875/",
    ),
    rich(
      "<h2>Type scales too</h2><p>The same thinking works for text. Pick a few sizes, such as 14, 16, 20, 24 and 32, and use nothing else.</p><h2>Put the scale in code</h2>",
    ),
    code(
      "css",
      ":root {\n  --space-1: 0.25rem;\n  --space-2: 0.5rem;\n  --space-4: 1rem;\n  --space-6: 1.5rem;\n  --space-8: 2rem;\n}\n\n.card { padding: var(--space-4); }",
    ),
    rich(
      "<h2>When to break it</h2><p>Sometimes an icon looks off by a pixel and needs a nudge. That is fine. Comment why, so the next person does not copy it as a rule.</p><h2>A review checklist</h2><ul><li>Are related things closer than unrelated things?</li><li>Is every value from the scale?</li><li>Is the space on the parent, using <code>gap</code>?</li><li>Does it still work with larger text?</li></ul>",
    ),
    rich(
      "<h2>Worked example: tidying a card</h2><p>Suppose a card has 13px padding, 7px under the title, 18px above the button and 11px between tags. Each was chosen by eye. Nobody knows which are deliberate.</p>",
    ),
    code(
      "css",
      "/* before */\n.card { padding: 13px; }\n.card h2 { margin-bottom: 7px; }\n\n/* after */\n.card {\n  display: flex;\n  flex-direction: column;\n  gap: 0.5rem;\n  padding: 1rem;\n}",
    ),
    rich(
      "<p>The new version has two numbers to remember, and changing the gap changes the whole card evenly.</p><h2>Agreeing with designers</h2><p>A scale only works if design and code use the same one. Set the same steps as variables in the design tool. When a mockup says 15px, ask whether 16 is meant. It almost always is.</p><h2>Moving an old project</h2><ol><li>List the values that are used now.</li><li>Map each to the nearest step.</li><li>Change one component at a time and compare before and after.</li></ol><p>Do not change everything in one go. A large sweep is hard to review.</p>",
    ),
    link(
      "Tailwind CSS: Theme variables",
      "https://tailwindcss.com/docs/theme",
      "How spacing and color tokens are defined in Tailwind v4.",
    ),
  ],
};
