import assert from "node:assert/strict";
import { test } from "node:test";
import { prepareBody } from "./prepare-body.ts";

test("strips scripts and handlers, ids headings, blocks bad URLs", () => {
  const { body, toc } = prepareBody([
    {
      fieldId: "richText",
      content:
        '<h2 onclick="x()">A &amp; B</h2><script>bad()</script><img src="x" onerror="y()"><a href="javascript:z()">l</a>',
    },
    { fieldId: "linkCard", title: "t", url: "javascript:alert(1)" },
  ]);
  const html = body[0].fieldId === "richText" ? body[0].content : "";
  assert.doesNotMatch(html, /script|onclick|onerror|javascript:/);
  assert.match(html, /<h2 id="section-1">/);
  assert.deepEqual(toc, [{ id: "section-1", text: "A & B", level: 2 }]);
  assert.equal(body[1].fieldId === "linkCard" && body[1].url, "");
});
