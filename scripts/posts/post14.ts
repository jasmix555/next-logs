import { rich, code, link, type Post } from "./blocks.ts";

export const post14: Post = {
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
  readingTime: 3,
  eyecatch: true,
  body: [
    rich(
      "<h2>The symptom</h2><p>A dropdown with <code>z-index: 9999</code> still sits under the next section. Adding more nines changes nothing.</p><h2>The idea: folders of paper</h2><p>A stacking context is like a folder. You can reorder the sheets inside it, but a sheet cannot rise above another folder that sits on top of yours.</p><h2>The cause</h2><p>A parent created its own stacking context. The dropdown can only be ordered among things inside that parent.</p>",
    ),
    code(
      "css",
      ".header { position: relative; z-index: 1; }\n.header .menu { position: absolute; z-index: 9999; }\n\n/* The whole header is at level 1, so this covers the menu */\n.banner { position: relative; z-index: 2; }",
    ),
    rich(
      "<h2>Common triggers</h2><ul><li>A positioned element with a z-index other than auto</li><li><code>position: fixed</code> or <code>sticky</code></li><li>opacity below 1</li><li>Any transform or filter</li><li><code>isolation: isolate</code>, which does it on purpose</li></ul><h2>How to debug</h2><p>Start at the element that is hidden and walk up through its parents in developer tools. Find the first one with a property from the list. Fix the order there, not on the child.</p>",
    ),
    code(
      "css",
      ".modal-root {\n  isolation: isolate; /* a deliberate, visible boundary */\n}",
    ),
    rich(
      "<h2>How the browser orders things</h2><p>Inside one context, from back to front: the context's background, negative z-index, normal content, then positioned elements and positive z-index. When two have the same level, the later one in the HTML wins.</p><h2>A scale for z-index</h2><p>Name your layers instead of guessing numbers.</p>",
    ),
    code(
      "css",
      ":root {\n  --z-dropdown: 10;\n  --z-header: 20;\n  --z-modal: 30;\n}\n.header { z-index: var(--z-header); }",
    ),
    rich(
      "<h2>Escaping the folder</h2><p>Sometimes a popup must leave its parent. In React, a portal renders it somewhere else in the page. The native <code>dialog</code> opened with <code>showModal()</code> is drawn in the top layer, above everything.</p>",
    ),
    code(
      "tsx",
      'import { createPortal } from "react-dom";\n\nreturn createPortal(<Menu />, document.body);',
    ),
    rich(
      "<h2>Worked example: the card that covers the menu</h2><p>You add a hover lift to cards. Suddenly your dropdown menu slides behind them. Nothing about the menu changed. The cards got a <code>transform</code>, which made new stacking contexts, and because they come later in the HTML they are painted on top.</p>",
    ),
    code(
      "css",
      ".menu-wrapper { position: relative; z-index: 10; }\n.card:hover { transform: translateY(-4px); }",
    ),
    rich(
      "<p>The fix is to give the <em>menu's parent</em> a higher level than the cards. Raising the number on the menu itself does nothing if its parent stays low.</p><h2>Questions to ask</h2><ul><li>Which two elements are really being compared? Often it is their parents.</li><li>Did a new animation, opacity or filter appear recently?</li><li>Could the order of the HTML solve it with no z-index at all?</li></ul>",
    ),
    link(
      "MDN: Stacking context",
      "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_positioned_layout/Stacking_context",
      "The full list of what creates one.",
    ),
  ],
};
