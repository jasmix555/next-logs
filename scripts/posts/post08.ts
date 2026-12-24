import { rich, code, callout, link, type Post } from "./blocks.ts";

export const post08: Post = {
  id: "server-components-mental-model",
  title: "A mental model for Server Components",
  excerpt:
    "Server Components run on the server and send their output, not their code. Start there and the rules stop feeling arbitrary.",
  category: "react",
  tags: ["react", "nextjs"],
  author: "theo-alvarez",
  related: ["nextjs-16-caching", "react-state-and-rendering"],
  difficulty: "beginner",
  readingTime: 3,
  eyecatch: true,
  featured: true,
  body: [
    rich(
      "<p>A Server Component runs on the server, produces UI, and is done. Its code never reaches the browser, so it cannot hold state or respond to clicks. That single fact explains most of the rules.</p><h2>A printed page and a remote control</h2><p>A Server Component is like a printed page: the reader gets the result, not the printer. A Client Component is like a remote control: the device itself must be in the reader's hand so they can press it.</p><h2>Why this is good</h2><ul><li>Less JavaScript to download, so pages react sooner.</li><li>You can read a database or call a private API directly in the component.</li><li>Secret keys stay on the server.</li></ul>",
    ),
    code(
      "tsx",
      "export default async function PostList() {\n  const posts = await getPosts(); // runs on the server only\n  return (\n    <ul>\n      {posts.map((post) => (\n        <li key={post.id}>{post.title}</li>\n      ))}\n    </ul>\n  );\n}",
      "PostList.tsx",
    ),
    rich(
      '<h2>What needs a Client Component</h2><ul><li>State and effects, such as <code>useState</code></li><li>Event handlers, such as <code>onClick</code></li><li>Browser things, such as <code>window</code> or <code>localStorage</code></li></ul><p>You mark such a file with <code>"use client"</code> at the top. The name is a little misleading: these components are still drawn once on the server to make the first HTML, and then become interactive in the browser.</p><h2>Mixing them</h2><p>A Server Component can render a Client Component and pass it plain data. A Client Component cannot import a Server Component, but it can receive one as <code>children</code>.</p>',
    ),
    code(
      "tsx",
      "// A Client Component that wraps server-made content\n<Lift>\n  <PostCard post={post} />\n</Lift>",
    ),
    callout(
      "tip",
      'Push "use client" down',
      "Mark the button that needs state, not the whole page. Everything a client file imports is bundled for the browser.",
    ),
    rich(
      "<h2>What crosses the border</h2><p>Props from a Server Component to a Client Component are turned into text and sent over the network. Strings, numbers, arrays and plain objects work. Ordinary functions do not. Also remember that whatever you pass can be read by the visitor, so pass only the fields you show.</p>",
    ),
    code(
      "tsx",
      "// Risky: sends every field, including private ones\n<Profile user={user} />\n\n// Better: send only what is shown\n<Profile name={user.name} />",
    ),
    rich(
      "<h2>A practical split</h2><p>A blog post page: the article, author and related posts stay on the server. Only the like button is a Client Component.</p>",
    ),
    code(
      "tsx",
      "// page.tsx (server)\nexport default async function Page() {\n  const post = await getPost();\n  return (\n    <article>\n      <h1>{post.title}</h1>\n      <LikeButton postId={post.id} />\n    </article>\n  );\n}",
      "page.tsx",
    ),
    rich(
      '<h2>Common mistakes</h2><ul><li>Adding <code>"use client"</code> at the top of a page to fix one error.</li><li>Using <code>window</code> in a Server Component.</li><li>Importing a secret-using file from client code. Add <code>import "server-only"</code> to such files.</li></ul>',
    ),
    link(
      "Next.js: Server and Client Components",
      "https://nextjs.org/docs/app/getting-started/server-and-client-components",
      "When to use each, with examples.",
    ),
  ],
};
