import { rich, code, callout, figure, link, type Post } from "./blocks.ts";

export const post11: Post = {
  id: "container-queries",
  title: "Container queries let a card stop caring about the viewport",
  excerpt:
    "Media queries ask how wide the screen is. A component usually wants to know how wide its own slot is.",
  category: "css",
  tags: ["css", "tailwind"],
  author: "mira-tanaka",
  related: ["flexbox-and-grid", "stacking-contexts"],
  difficulty: "intermediate",
  readingTime: 3,
  eyecatch: true,
  body: [
    rich(
      "<p>Put the same card in a sidebar and in a wide grid. A media query looks at the whole screen, so it treats both alike, even though one slot is narrow and one is wide. A container query looks at the slot.</p><h2>Two steps</h2><ol><li>Tell a parent to be measurable with <code>container-type</code>.</li><li>Style the children with <code>@container</code>.</li></ol>",
    ),
    code(
      "css",
      ".card-slot {\n  container-type: inline-size; /* measure my width */\n}\n\n@container (min-width: 30rem) {\n  .card {\n    display: grid;\n    grid-template-columns: 10rem 1fr;\n  }\n}",
      "card.css",
    ),
    figure(
      "figure-container",
      "Two boxes of different widths, the wider one split into two columns",
      "One component, two layouts, no viewport breakpoints.",
      "wide",
    ),
    rich(
      "<h2>You cannot style the container itself</h2><p>The rule styles things inside the container. That is why there are two elements: the slot is measured, the card changes.</p><h2>In Tailwind v4</h2>",
    ),
    code(
      "html",
      '<div class="@container">\n  <article class="flex flex-col @md:flex-row">...</article>\n</div>',
    ),
    rich(
      "<p>Use a media query for the page layout, and a container query for a component that is reused in different places.</p>",
    ),
    callout(
      "info",
      "A container cannot size itself from its children",
      "With inline-size containment, the width must come from the parent layout, or the box can collapse.",
    ),
    rich(
      "<h2>Named containers</h2><p>With containers inside containers, give them names so a rule asks the right one.</p>",
    ),
    code(
      "css",
      ".sidebar {\n  container: sidebar / inline-size;\n}\n\n@container sidebar (min-width: 20rem) {\n  .nav-label { display: inline; }\n}",
    ),
    rich(
      "<h2>Container units</h2><p><code>cqi</code> is one percent of the container's width. Use <code>clamp</code> to set limits.</p>",
    ),
    code("css", ".card-title {\n  font-size: clamp(1rem, 6cqi, 2rem);\n}"),
    rich(
      "<h2>When to use which</h2><ul><li>Page columns and navigation: media query.</li><li>A card used in a sidebar and a grid: container query.</li><li>User settings such as reduced motion: media query.</li></ul>",
    ),
    rich(
      "<h2>Worked example: one card, two places</h2><p>Your blog shows a card in a narrow sidebar and in a wide main column. With media queries you would write special classes for each place, and add more each time the card moves. With a container query the card decides for itself.</p>",
    ),
    code(
      "tsx",
      'export function PostCard({ post }: { post: PostSummary }) {\n  return (\n    <div className="@container">\n      <article className="flex flex-col gap-3 @md:flex-row">\n        <img src={post.image} alt="" className="@md:w-40" />\n        <h2>{post.title}</h2>\n      </article>\n    </div>\n  );\n}',
    ),
    rich(
      "<h2>Sizes are not the screen sizes</h2><p>In Tailwind, <code>@md</code> means the container is at least 28rem wide. It is a different scale from <code>md:</code>, which looks at the screen.</p><h2>If nothing happens</h2><ul><li>Is there a parent with <code>container-type</code> or <code>@container</code>?</li><li>Are you styling the container itself? Style a child instead.</li><li>Did the container collapse to zero width? Give it a width from its parent.</li></ul>",
    ),
    link(
      "MDN: CSS container queries",
      "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_containment/Container_queries",
      "Syntax and named containers.",
    ),
  ],
};
