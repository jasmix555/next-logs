import { rich, code, callout, link, type Post } from "./blocks.ts";

export const post10: Post = {
  id: "nextjs-16-caching",
  title: "Caching in Next.js 16: nothing is cached until you say so",
  excerpt:
    "The App Router used to cache by default. With Cache Components you opt in, function by function, and can point at what is stale.",
  category: "nextjs",
  tags: ["nextjs", "performance", "react"],
  author: "theo-alvarez",
  related: ["server-components-mental-model", "connecting-to-an-api"],
  difficulty: "intermediate",
  readingTime: 3,
  eyecatch: true,
  featured: true,
  body: [
    rich(
      '<h2>What a cache is</h2><p>A cache is a saved copy of an answer. Making it once and handing out copies is faster than making it again for every visitor. The hard part is knowing when the copy is out of date.</p><h2>The old default</h2><p>In earlier versions of the App Router, <code>fetch</code> results were cached unless you opted out. A page could show old data and nothing in your code explained why.</p><h2>The new default</h2><p>With Cache Components turned on, you mark what should be cached with <code>"use cache"</code>. Everything else runs when the request arrives, and Next.js asks you to wrap it in <code>Suspense</code> so the rest of the page can be sent first.</p>',
    ),
    code(
      "ts",
      'import { cacheLife, cacheTag } from "next/cache";\n\nexport async function getPosts() {\n  "use cache";\n  cacheLife("hours"); // how long the copy may live\n  cacheTag("posts"); // a name, so we can throw it away early\n  return fetchPostsFromCms();\n}',
      "queries.ts",
    ),
    rich(
      "<p>The function's arguments are part of the saved copy's identity. Page 1 and page 2 get separate copies without extra work.</p><h2>Suspense: show the rest first</h2>",
    ),
    code(
      "tsx",
      "<Suspense fallback={<PostListSkeleton />}>\n  <Posts />\n</Suspense>",
    ),
    rich(
      "<p>The visitor sees the grey frame at once, and it is swapped for the posts when they are ready.</p><h2>Invalidating on publish</h2><p>A tag is a name you can expire later. When the CMS calls your webhook, you revalidate the tag and the next visitor gets fresh content.</p>",
    ),
    code(
      "ts",
      'import { revalidateTag } from "next/cache";\n\n// In a route handler. The second argument is required in Next.js 16.\nrevalidateTag("posts", { expire: 0 });',
      "route.ts",
    ),
    callout(
      "warning",
      "updateTag is not for webhooks",
      "updateTag only works inside Server Actions. In a route handler, use revalidateTag.",
    ),
    rich(
      '<h2>How long a copy lives</h2><p><code>cacheLife</code> takes a named profile such as <code>"minutes"</code>, <code>"hours"</code> or <code>"days"</code>. Time is the safety net. Tags are the fast path.</p><h2>Choosing tags</h2><p>Give the list a shared tag and each post its own, so editing one post does not throw away every other page.</p>',
    ),
    code(
      "ts",
      'export async function getPost(slug: string) {\n  "use cache";\n  cacheLife("hours");\n  cacheTag(slug);\n  return fetchPost(slug);\n}',
    ),
    rich(
      "<h2>What not to cache</h2><ul><li>Anything personal, such as a signed-in user's data.</li><li>Draft previews.</li><li>Values that must be exact now, such as remaining stock at checkout.</li></ul><h2>Debugging stale pages</h2><ol><li>Is the data correct in the CMS?</li><li>Did the webhook arrive, and did it answer 200?</li><li>Does the tag you expire match the tag you set, letter for letter?</li></ol>",
    ),
    rich(
      "<h2>Follow one visit</h2><ol><li>The first visitor asks for the blog list. There is no saved copy, so the server calls the CMS and keeps the answer.</li><li>The second visitor gets the saved copy. No CMS call happens.</li><li>You publish a new post. The CMS calls your webhook.</li><li>The webhook expires the <code>posts</code> tag.</li><li>The next visitor causes a fresh call and sees the new post.</li></ol><p>Without step 3 the site still updates, only later, when the copy's lifetime ends.</p><h2>Request data and Suspense</h2><p>Some things are different for each visit, such as search words in the address. They cannot be prepared in advance. Put the part that reads them inside <code>Suspense</code>, so the header and title can show immediately.</p>",
    ),
    code(
      "tsx",
      "export default function Page({ searchParams }: Props) {\n  return (\n    <>\n      <h1>All posts</h1>\n      <Suspense fallback={<PostListSkeleton />}>\n        <Results searchParams={searchParams} />\n      </Suspense>\n    </>\n  );\n}",
    ),
    link(
      "Next.js: revalidateTag",
      "https://nextjs.org/docs/app/api-reference/functions/revalidateTag",
      "The official reference, including cache life profiles.",
    ),
  ],
};
