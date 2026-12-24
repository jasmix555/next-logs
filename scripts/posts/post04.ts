import { rich, code, callout, link, type Post } from "./blocks.ts";

export const post04: Post = {
  id: "javascript-async-await",
  title: "Async and await: how JavaScript waits without freezing",
  excerpt:
    "Promises, await, errors and running requests side by side, explained with a coffee shop and a few short examples.",
  category: "javascript",
  tags: ["javascript"],
  author: "theo-alvarez",
  related: ["connecting-to-an-api", "why-typescript"],
  difficulty: "beginner",
  readingTime: 3,
  eyecatch: true,
  body: [
    rich(
      "<p>JavaScript does one thing at a time. Some things are slow, like asking a server for data. If it simply stood and waited, the page would freeze. Instead it starts the slow job, does other work, and comes back when the answer is ready.</p><h2>Promises</h2><p>At a coffee shop you pay and get a ticket. The ticket is not coffee, but it will turn into coffee, or into an apology. A <strong>promise</strong> is that ticket. It is waiting, then it either succeeds or fails.</p><h2>await</h2><p><code>await</code> means: pause this function here until the ticket is ready. Only this function pauses. The rest of the page keeps working. You can use it inside a function marked <code>async</code>.</p>",
    ),
    code(
      "js",
      'async function loadPost(id) {\n  const response = await fetch(`/api/posts/${id}`);\n  if (!response.ok) throw new Error(`Failed: ${response.status}`);\n  return response.json();\n}\n\n// An async function always returns a promise.\nconst post = await loadPost("hello");',
    ),
    rich("<h2>Handling failure</h2>"),
    code(
      "js",
      'try {\n  const post = await loadPost("hello");\n  show(post);\n} catch (error) {\n  showMessage("Could not load the post. Try again.");\n  console.error(error);\n}',
    ),
    rich(
      "<h2>One after another, or together</h2><p>If two requests do not need each other, do not make the second wait for the first.</p>",
    ),
    code(
      "js",
      "// Slow: 1 second + 1 second = 2 seconds\nconst post = await getPost();\nconst author = await getAuthor();\n\n// Faster: both start now, about 1 second in total\nconst [post2, author2] = await Promise.all([getPost(), getAuthor()]);",
    ),
    callout(
      "warning",
      "forEach does not wait",
      "An await inside array.forEach does not pause the outer function. Use a for...of loop, or Promise.all with map.",
    ),
    rich(
      "<h2>What really happens: the event loop</h2><p>JavaScript has one worker. Code that is running now sits on the <strong>call stack</strong>. When a timer or a reply is ready, its follow-up waits in a queue. The worker takes from the queue only when the stack is empty. Promise follow-ups go before timers.</p>",
    ),
    code(
      "js",
      'console.log("1");\nsetTimeout(() => console.log("2: timer"), 0);\nPromise.resolve().then(() => console.log("3: promise"));\nconsole.log("4");\n// Prints: 1, 4, 3: promise, 2: timer',
    ),
    rich(
      "<h2>When some may fail</h2><p><code>Promise.all</code> fails as soon as one fails. <code>Promise.allSettled</code> waits for all and tells you which worked.</p>",
    ),
    code(
      "js",
      'const results = await Promise.allSettled([getPost(), getComments()]);\n\nfor (const r of results) {\n  if (r.status === "fulfilled") show(r.value);\n  else console.error(r.reason);\n}',
    ),
    rich(
      "<h2>Cancel and time out</h2><p>A request can hang. Give it a limit.</p>",
    ),
    code(
      "js",
      "const response = await fetch(url, {\n  signal: AbortSignal.timeout(5000), // give up after 5 seconds\n});",
    ),
    rich(
      "<h2>Common mistakes</h2><ul><li>Forgetting <code>await</code>, so you get a promise instead of the data.</li><li>Waiting for requests one by one when they could run together.</li><li>Catching an error and doing nothing, which hides the bug.</li></ul>",
    ),
    link(
      "MDN: async function",
      "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function",
      "The full behaviour of async and await.",
    ),
  ],
};
