import assert from "node:assert/strict";
import { test } from "node:test";
import { listHref, toSort } from "./sorts.ts";

test("list address and sort input", () => {
  assert.equal(toSort("toString"), "newest");
  assert.equal(toSort("quick"), "quick");
  assert.equal(listHref({ sort: "newest", page: 1 }), "/blog");
  assert.equal(
    listHref({ q: "a b", category: "css", sort: "oldest", page: 2 }),
    "/blog?q=a+b&category=css&sort=oldest&page=2",
  );
});
