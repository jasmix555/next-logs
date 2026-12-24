import { rich, code, link, type Post } from "./blocks.ts";

export const post07: Post = {
  id: "flexbox-and-grid",
  title: "Flexbox or Grid? One line or two directions",
  excerpt:
    "Flexbox arranges items along one line. Grid arranges rows and columns together. Here is how to choose.",
  category: "css",
  tags: ["css", "tailwind"],
  author: "mira-tanaka",
  related: ["container-queries", "boring-spacing-scale"],
  difficulty: "beginner",
  readingTime: 3,
  eyecatch: true,
  body: [
    rich(
      "<p>Both tools place things inside a box. The box is the parent; the things are its children. You write the layout on the parent.</p><h2>Flexbox: one direction</h2><p>Think of beads on a string. They sit in a row or a column, and you decide the spacing.</p>",
    ),
    code(
      "css",
      ".nav {\n  display: flex;\n  justify-content: space-between; /* along the line */\n  align-items: center; /* across the line */\n  gap: 1rem;\n}",
    ),
    rich(
      "<h2>Grid: rows and columns</h2><p>Think of an egg box. You decide the slots first and the items fill them.</p>",
    ),
    code(
      "css",
      ".cards {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(16rem, 1fr));\n  gap: 1.5rem;\n}",
    ),
    rich(
      "<p>That one line makes as many columns as fit, each at least 16rem wide. There is no media query. On a very narrow screen, under 16rem, it would overflow; use <code>minmax(min(16rem, 100%), 1fr)</code> to prevent that.</p><h2>How to choose</h2><ul><li>A menu, a toolbar, an icon beside text: Flexbox.</li><li>A card gallery or a page layout: Grid.</li><li>They work together: a grid of cards, each card a flex column.</li></ul><h2>In Tailwind</h2>",
    ),
    code(
      "html",
      '<ul class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">\n  <li class="flex flex-col gap-2">...</li>\n</ul>',
    ),
    rich(
      "<h2>The two axes</h2><p>In Flexbox, <code>justify-content</code> works along the direction of the line and <code>align-items</code> across it. With <code>flex-direction: column</code> the line runs downwards, so they swap.</p><h2>Growing and shrinking</h2><p><code>flex: 1</code> means take the free space. A common surprise: a flex child will not shrink below its content, so long text pushes the layout wide. <code>min-width: 0</code> fixes it.</p>",
    ),
    code(
      "css",
      ".sidebar { flex: 0 0 16rem; } /* fixed */\n.content { flex: 1; min-width: 0; } /* the rest */",
    ),
    rich("<h2>Grid areas: draw the layout</h2>"),
    code(
      "css",
      '.page {\n  display: grid;\n  grid-template-columns: 16rem 1fr;\n  grid-template-areas:\n    "header header"\n    "side   main";\n}\nheader { grid-area: header; }\naside { grid-area: side; }\nmain { grid-area: main; }',
    ),
    rich("<h2>Centering</h2>"),
    code("css", ".center {\n  display: grid;\n  place-items: center;\n}"),
    rich(
      "<h2>Worked example: a header and card list</h2><p>The header is one line: logo on the left, links on the right. That is Flexbox. The cards form rows and columns. That is Grid. Inside each card, the date should sit at the bottom even when titles differ in length. That is Flexbox again.</p>",
    ),
    code(
      "css",
      ".header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n\n.list {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(16rem, 1fr));\n  gap: 1.5rem;\n}\n\n.card {\n  display: flex;\n  flex-direction: column;\n}\n.card time {\n  margin-top: auto; /* push to the bottom */\n}",
    ),
    rich(
      "<h2>auto-fill or auto-fit</h2><p>With only two cards on a wide screen, <code>auto-fill</code> keeps empty columns, so the cards stay narrow. <code>auto-fit</code> removes the empty columns, so the two cards stretch.</p><h2>When the layout breaks</h2><ul><li>Items overflow: add <code>min-width: 0</code> to the flex child, or <code>flex-wrap: wrap</code> to the parent.</li><li>Alignment does nothing: check there is free space. A box only as tall as its content has nothing to centre in.</li><li>Unsure what happens: developer tools show a grid or flex badge that draws the lines on the page.</li></ul>",
    ),
    link(
      "MDN: CSS grid layout",
      "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout",
      "Guides for tracks, areas and alignment.",
    ),
  ],
};
