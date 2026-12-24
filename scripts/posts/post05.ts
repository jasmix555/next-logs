import { rich, code, link, type Post } from "./blocks.ts";

export const post05: Post = {
  id: "semantic-html",
  title: "Semantic HTML: pick the element that means what you mean",
  excerpt:
    "A div can look like a button but cannot act like one. The right element gives you keyboard support and meaning for free.",
  category: "accessibility",
  tags: ["html", "a11y"],
  author: "priya-nair",
  related: ["focus-visible", "testing-what-users-see"],
  difficulty: "beginner",
  readingTime: 3,
  eyecatch: true,
  body: [
    rich(
      "<p>HTML is not about how things look. That is CSS. HTML says what things <em>are</em>. Screen readers, search engines and the browser itself depend on that.</p><h2>A button that is not a button</h2>",
    ),
    code(
      "html",
      '<!-- Looks fine, but you cannot Tab to it or press Enter -->\n<div class="btn" onclick="save()">Save</div>\n\n<!-- Focus, Enter, Space and a spoken "button" come free -->\n<button type="button" onclick="save()">Save</button>',
    ),
    rich(
      "<h2>Button or link?</h2><ul><li>It goes somewhere: use <code>&lt;a href&gt;</code>.</li><li>It does something on this page: use <code>&lt;button&gt;</code>.</li></ul><h2>The page skeleton</h2>",
    ),
    code(
      "html",
      "<header>\n  <nav>...main links...</nav>\n</header>\n<main>\n  <article>\n    <h1>Post title</h1>\n    <h2>A section</h2>\n  </article>\n</main>\n<footer>...</footer>",
    ),
    rich(
      "<p>People using a screen reader can jump straight to <code>main</code>, or move from heading to heading like a table of contents. Keep headings in order and do not choose a level for its size.</p><h2>Forms</h2><p>Every input needs a label. Clicking the label also focuses the input, which helps everyone.</p>",
    ),
    code(
      "html",
      '<label for="email">Email</label>\n<input id="email" name="email" type="email" autocomplete="email" required />',
    ),
    rich(
      '<p><code>type="email"</code> gives phones the right keyboard and checks the format with no JavaScript. In React the attributes are written <code>htmlFor</code> and <code>autoComplete</code>.</p><h2>Images</h2><p><code>alt</code> describes what the image tells the reader. If it is only decoration, write <code>alt=""</code> so it is skipped.</p>',
    ),
    rich(
      "<h2>The div soup problem</h2><p>A page made only of <code>div</code> elements is like a book with no chapters or headings. It can look right and still be impossible to skim.</p><h2>Lists and tables</h2><p>Use <code>ul</code> for a group, <code>ol</code> when order matters, and <code>table</code> only for data with rows and columns. Never use a table for page layout.</p>",
    ),
    code(
      "html",
      '<table>\n  <caption>Plan limits</caption>\n  <tr>\n    <th scope="col">Plan</th>\n    <th scope="col">APIs</th>\n  </tr>\n  <tr>\n    <td>Hobby</td>\n    <td>5</td>\n  </tr>\n</table>',
    ),
    rich(
      "<h2>Free behaviour you might rebuild by hand</h2><ul><li><code>details</code> and <code>summary</code>: show and hide without JavaScript.</li><li><code>dialog</code>: a modal that manages focus when opened with <code>showModal()</code>.</li><li><code>form</code>: Enter submits it.</li></ul>",
    ),
    code(
      "html",
      "<details>\n  <summary>What is an API?</summary>\n  <p>A way for programs to ask each other for data.</p>\n</details>",
    ),
    rich(
      "<h2>ARIA: only when HTML is not enough</h2><p>ARIA attributes change what screen readers hear. They add no behaviour. A real element is better than a div with a <code>role</code>.</p><h2>Check yourself</h2><ol><li>Can you reach everything with Tab?</li><li>Is there one <code>h1</code>, and do headings go in order?</li><li>Does every input have a label?</li><li>Does the page make sense with CSS turned off?</li></ol>",
    ),
    rich(
      "<h2>Worked example: fixing a card</h2><p>Here is a card as many people first write it. It looks right in the browser. But a screen reader announces only loose text, and the keyboard cannot open it.</p>",
    ),
    code(
      "html",
      '<div class="card" onclick="open()">\n  <div class="big">Flexbox or Grid?</div>\n  <div>Dec 24</div>\n  <div>How to choose.</div>\n</div>',
    ),
    rich(
      "<p>Now ask what each part <em>is</em>. The card is a self-contained piece, so it is an <code>article</code>. The big text is a heading. The date is a <code>time</code>. Opening the post is navigation, so it needs a link.</p>",
    ),
    code(
      "html",
      '<article class="card">\n  <h2><a href="/blog/flexbox-and-grid">Flexbox or Grid?</a></h2>\n  <time datetime="2026-12-24">Dec 24</time>\n  <p>How to choose.</p>\n</article>',
    ),
    rich(
      "<p>You gained keyboard support, open-in-new-tab, a heading people can jump to, and a date that machines understand. You wrote no JavaScript.</p><h2>How to see what a screen reader sees</h2><p>In developer tools, open the Accessibility panel and pick an element. It shows the <strong>role</strong> (what it is) and the <strong>name</strong> (what it is called). A button with only an icon has no name. Give it one with visible text or <code>aria-label</code>.</p>",
    ),
    link(
      "MDN: HTML elements reference",
      "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements",
      "What each element means.",
    ),
  ],
};
