import { rich, code, quote, link, type Post } from "./blocks.ts";

export const post18: Post = {
  id: "testing-what-users-see",
  title: "Test what people see, not how you built it",
  excerpt:
    "Query by role and name. Your tests survive refactors and quietly check your accessibility too.",
  category: "react",
  tags: ["testing", "tooling", "a11y"],
  author: "priya-nair",
  related: ["semantic-html", "focus-visible"],
  difficulty: "intermediate",
  readingTime: 3,
  eyecatch: true,
  body: [
    rich(
      "<p>A test is code that checks your code, so you do not have to click through the site after every change.</p><p>A test that looks for a class name breaks when you rename the class. A test that looks for a button called Save breaks when the user can no longer save. The second kind is the one you want.</p><h2>Three steps</h2><ol><li><strong>Arrange</strong>: put the component on a pretend page.</li><li><strong>Act</strong>: do what a person would do.</li><li><strong>Assert</strong>: check what they would see.</li></ol>",
    ),
    code(
      "tsx",
      'render(<Editor />); // arrange\nawait userEvent.click(screen.getByRole("button", { name: "Save" })); // act\nexpect(screen.getByRole("status")).toHaveTextContent("Saved"); // assert',
      "Editor.test.tsx",
    ),
    rich(
      "<h2>Small logic needs no page</h2><p>A plain function is the easiest thing to test. Node has a test runner built in.</p>",
    ),
    code(
      "ts",
      'import assert from "node:assert/strict";\nimport { test } from "node:test";\n\nconst safeUrl = (url: string) => (/^https?:\\/\\//i.test(url) ? url : "");\n\ntest("blocks script links", () => {\n  assert.equal(safeUrl("javascript:alert(1)"), "");\n});',
      "safe-url.test.ts",
    ),
    rich(
      "<p>Test the parts where a mistake would hurt: money, security, data that could be lost.</p>",
    ),
    quote(
      "Make it work, make it right, make it fast.",
      "Kent Beck",
      "https://wiki.c2.com/?MakeItWorkMakeItRightMakeItFast",
    ),
    rich(
      "<h2>Three kinds of test</h2><ul><li><strong>Unit</strong>: one function. Fast, many of them.</li><li><strong>Component or integration</strong>: parts working together.</li><li><strong>End to end</strong>: a real browser clicks through the site, for example with Playwright. Slow, so keep them for the important journeys.</li></ul>",
    ),
    code(
      "ts",
      'import { test, expect } from "@playwright/test";\n\ntest("a reader can open a post", async ({ page }) => {\n  await page.goto("http://localhost:3000/blog");\n  await page.getByRole("link", { name: /server components/i }).click();\n  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();\n});',
      "blog.spec.ts",
    ),
    rich(
      "<h2>Which query first</h2><ol><li><code>getByRole</code> with a name</li><li><code>getByLabelText</code> for form fields</li><li><code>getByText</code></li><li><code>getByTestId</code> only as a last choice</li></ol><h2>Good habits</h2><ul><li>Each test works alone, in any order.</li><li>When you fix a bug, first write a test that fails because of it.</li><li>Do not test the library. Test your own rules.</li></ul>",
    ),
    rich(
      "<h2>Worked example: testing a pagination rule</h2><p>Page numbers come from the address, so anyone can type anything there. A small function cleans the value, and a test proves it.</p>",
    ),
    code(
      "ts",
      "export function pageNumber(value: string | undefined): number {\n  const n = Number(value);\n  return Number.isInteger(n) && n > 0 ? n : 1;\n}",
      "page-number.ts",
    ),
    code(
      "ts",
      'import assert from "node:assert/strict";\nimport { test } from "node:test";\nimport { pageNumber } from "./page-number.ts";\n\ntest("bad input falls back to page 1", () => {\n  for (const bad of [undefined, "0", "-2", "abc", "1.5"]) {\n    assert.equal(pageNumber(bad), 1);\n  }\n  assert.equal(pageNumber("3"), 3);\n});',
      "page-number.test.ts",
    ),
    rich(
      "<p>Notice what the test tries: empty, zero, negative, letters and decimals. Bugs live at the edges, so test there.</p><h2>When a test fails</h2><p>Read the message before changing anything. Decide whether the code is wrong or the test expects the wrong thing. Never edit the expected value only to make it pass.</p>",
    ),
    link(
      "Testing Library: About queries",
      "https://testing-library.com/docs/queries/about/",
      "Which query to reach for first, and why.",
    ),
  ],
};
