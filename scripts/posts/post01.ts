import { rich, code, link, type Post } from "./blocks.ts";

export const post01: Post = {
  id: "connecting-to-an-api",
  title: "Connecting to an API: from URL to typed data",
  excerpt:
    "What happens between your page and a CMS: the request, the secret key, the errors you must handle, and where the code should live.",
  category: "nextjs",
  tags: ["nextjs", "typescript", "javascript"],
  author: "theo-alvarez",
  related: ["why-typescript", "javascript-async-await"],
  difficulty: "beginner",
  readingTime: 4,
  eyecatch: true,
  featured: true,
  body: [
    rich(
      "<p>An API is a door into someone else's data. You do not open their database. You send a message to an address, and they send a message back. A restaurant works the same way: you do not walk into the kitchen, you give the waiter an order and wait for the plate.</p><h2>The four parts of a request</h2><ul><li><strong>URL</strong>: which thing you want, such as <code>/api/v1/blogs</code>.</li><li><strong>Method</strong>: what you want to do. <code>GET</code> reads, <code>POST</code> creates, <code>PATCH</code> changes, <code>DELETE</code> removes.</li><li><strong>Headers</strong>: extra notes on the envelope, like your key.</li><li><strong>Body</strong>: the data you send. A <code>GET</code> has none.</li></ul><p>The answer also has parts: a <strong>status code</strong> and a body, usually written as JSON (text that looks like a JavaScript object).</p><h2>A first request</h2><p>This blog reads its posts from microCMS. The smallest version looks like this.</p>",
    ),
    code(
      "ts",
      'const response = await fetch(\n  `https://${domain}.microcms.io/api/v1/blogs?limit=10`,\n  { headers: { "X-MICROCMS-API-KEY": apiKey } },\n);\n\nconst data = await response.json();\nconsole.log(data.contents); // an array of posts',
      "first-request.ts",
    ),
    rich(
      "<p>There are two <code>await</code>s because there are two waits. First the answer starts to arrive (status and headers). Then the rest of the body finishes downloading and is turned into an object.</p><h2>Status codes you will meet</h2><ul><li><strong>200</strong>: it worked.</li><li><strong>400</strong>: your request is written wrong.</li><li><strong>401</strong>: the key is missing or wrong.</li><li><strong>403</strong>: the key is fine but is not allowed to do this.</li><li><strong>404</strong>: there is nothing at that address.</li><li><strong>429</strong>: you are asking too fast. Wait, then try again.</li><li><strong>500</strong> and above: the other side broke.</li></ul><h2>The trap: fetch does not fail on a 404</h2><p><code>fetch</code> only throws when the request could not be made at all, for example with no network. A 404 or a 500 is still a reply, so your code carries on with the wrong data. You have to check <code>response.ok</code> yourself.</p>",
    ),
    code(
      "ts",
      'export async function microcmsGet<T>(endpoint: string): Promise<T> {\n  const response = await fetch(\n    `https://${domain}.microcms.io/api/v1/${endpoint}`,\n    { headers: { "X-MICROCMS-API-KEY": apiKey } },\n  );\n\n  if (!response.ok) {\n    throw new Error(`GET ${endpoint} failed: ${response.status}`);\n  }\n\n  return (await response.json()) as T;\n}',
      "client.ts",
    ),
    rich(
      '<p>Now every request goes through one function. If the key header changes, you edit one place. The <code>&lt;T&gt;</code> is a blank you fill in when you call it: <code>microcmsGet&lt;PostList&gt;("blogs")</code> says which shape you expect back.</p><p>Be honest about <code>as T</code>. It is a promise you make to TypeScript, not a check. If the CMS sends something else, nothing stops it here.</p><h2>Keeping the key secret</h2><p>Anything that runs in the browser can be read by anyone who opens developer tools. A key placed there is public. So:</p><ol><li>Put the key in <code>.env.local</code>, and keep that file out of git.</li><li>Do not start its name with <code>NEXT_PUBLIC_</code>. That prefix sends the value to the browser.</li><li>Call the API from a Server Component or a route handler.</li><li>Give the key only the permission it needs. A site that only shows posts needs a read key.</li></ol>',
    ),
    code(
      "ts",
      'import "server-only"; // the build fails if browser code imports this file\n\nfunction required(name: string): string {\n  const value = process.env[name];\n  if (!value) throw new Error(`Missing ${name}. Add it to .env.local.`);\n  return value;\n}\n\nexport const env = {\n  apiKey: required("MICROCMS_API_KEY"),\n};',
      "env.ts",
    ),
    rich(
      "<p>Failing early with a clear message saves an hour of guessing why you get a 401.</p><h2>When the other side calls you</h2><p>So far you asked for data. A <strong>webhook</strong> is the reverse: the CMS calls your site when something changes. Because anyone can send a request to a public address, the CMS signs each message with a secret you both know. Your route does the same calculation and compares. If the two do not match, it answers 401 and does nothing.</p><h2>Checklist</h2><ul><li>Check <code>response.ok</code>.</li><li>Decide what the user sees when it fails.</li><li>Never put a secret key in browser code.</li><li>Ask only for the fields you show.</li><li>Cache answers that rarely change.</li></ul>",
    ),
    link(
      "MDN: Using the Fetch API",
      "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch",
      "Requests, responses, headers and error handling.",
    ),
  ],
};
