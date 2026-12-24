import { rich, code, callout, quote, type Post } from "./blocks.ts";

export const post13: Post = {
  id: "focus-visible",
  title: "Stop removing focus outlines",
  excerpt:
    "Use :focus-visible to show a clear ring to keyboard users without flashing it on every mouse click.",
  category: "accessibility",
  tags: ["a11y", "css"],
  author: "priya-nair",
  related: ["semantic-html", "reduced-motion"],
  difficulty: "beginner",
  readingTime: 3,
  eyecatch: true,
  body: [
    rich(
      '<p><code>outline: none</code> makes a site very hard to use for anyone navigating with a keyboard. They can press Tab, but they cannot see where they are.</p><h2>What focus is</h2><p>Focus is the element that will receive your next key press. The outline is its "you are here" marker.</p><h2>Why people remove it</h2><p>With <code>:focus</code>, a ring can appear after a mouse click, which looks untidy. <code>:focus-visible</code> fixes that: the browser shows the ring when it judges the person needs it, such as when moving by keyboard.</p>',
    ),
    code(
      "css",
      ":focus-visible {\n  outline: 2px solid currentColor;\n  outline-offset: 2px;\n}",
    ),
    rich(
      "<h2>Check the colour</h2><p>The ring must stand out from what is behind it. <code>currentColor</code> reuses the text colour, which usually works.</p><h2>Order matters too</h2><p>Tab follows the order of your HTML. If CSS moves things around on screen, focus will seem to jump.</p>",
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
    rich(
      "<h2>Skip links</h2><p>Keyboard users should not Tab through the whole menu on every page. A skip link jumps to the content and only shows when focused.</p>",
    ),
    code(
      "html",
      '<a class="skip" href="#content">Skip to content</a>\n...\n<main id="content">...</main>',
    ),
    code(
      "css",
      ".skip { position: absolute; left: -999px; }\n.skip:focus { left: 1rem; top: 1rem; }",
    ),
    rich(
      "<h2>tabindex</h2><ul><li><code>0</code>: can be reached with Tab, in page order.</li><li><code>-1</code>: can be focused by code only.</li><li>Above 0: avoid. It scrambles the order.</li></ul><h2>Dialogs</h2><p>When a dialog opens, focus should move into it. When it closes, focus should return to the button that opened it. The native <code>dialog</code> element with <code>showModal()</code> helps with this.</p>",
    ),
    rich(
      "<h2>A ring that works on any background</h2><p>One colour can disappear on a dark button or a photo. Two rings, one light and one dark, stay visible on both.</p>",
    ),
    code(
      "css",
      ":focus-visible {\n  outline: 2px solid #111;\n  outline-offset: 2px;\n  box-shadow: 0 0 0 5px #fff;\n}",
    ),
    rich(
      "<h2>Focus inside a card</h2><p>When a whole card is one link, you may want the ring around the card and not only the title. <code>:focus-within</code> styles a parent when something inside it has focus.</p>",
    ),
    code("css", ".card:focus-within {\n  outline: 2px solid currentColor;\n}"),
    rich(
      "<h2>A two minute keyboard test</h2><ol><li>Press Tab from the top. Can you always see where you are?</li><li>Press Enter on links and buttons. Do they work?</li><li>Press Shift and Tab. Can you go back?</li><li>Open a menu or dialog. Can you close it with Escape, and do you land where you were?</li></ol>",
    ),
  ],
};
