import { rich, code, link, type Post } from "./blocks.ts";

export const post06: Post = {
  id: "react-state-and-rendering",
  title: "React state: what makes the screen update",
  excerpt:
    "Props come in, state is remembered, and a change to state redraws the component. Most React bugs live in the gaps.",
  category: "react",
  tags: ["react", "javascript"],
  author: "theo-alvarez",
  related: ["server-components-mental-model", "why-typescript"],
  difficulty: "beginner",
  readingTime: 3,
  eyecatch: true,
  body: [
    rich(
      "<p>A React component is a function that returns what the screen should look like. When the data changes, React runs the function again and updates only the parts of the page that differ. Running it again is called a <strong>render</strong>.</p><h2>Props and state</h2><ul><li><strong>Props</strong> are handed in by the parent. Read them, do not change them.</li><li><strong>State</strong> is memory the component keeps between renders.</li></ul>",
    ),
    code(
      "tsx",
      '"use client";\nimport { useState } from "react";\n\nexport function Likes() {\n  const [count, setCount] = useState(0);\n\n  return (\n    <button onClick={() => setCount(count + 1)}>\n      {count} likes\n    </button>\n  );\n}',
      "Likes.tsx",
    ),
    rich(
      "<h2>Why not a normal variable?</h2><p>A normal variable starts again on every render, and changing it does not ask React to redraw. State does both jobs.</p><h2>State is a snapshot</h2><p>Within one render, <code>count</code> never changes. Calling <code>setCount</code> asks for a new render; it does not edit the variable you are holding.</p>",
    ),
    code(
      "ts",
      "setCount(count + 1);\nsetCount(count + 1); // still only +1\n\nsetCount((c) => c + 1);\nsetCount((c) => c + 1); // +2",
    ),
    rich(
      "<h2>Do not edit objects and arrays</h2><p>React notices a change when you give it a new value. Pushing into the old array keeps the same array, so nothing may happen.</p>",
    ),
    code(
      "ts",
      "items.push(next); // wrong: same array\nsetItems([...items, next]); // right: a new array",
    ),
    rich(
      '<h2>Lists need keys</h2><p>A <code>key</code> is a name tag so React can tell which item is which after sorting or deleting. Use an ID from your data. A list position changes when the list changes.</p><h2>Ask first: is it state?</h2><p>If you can calculate a value from props or other state, calculate it during the render. Storing a copy means two things that can disagree.</p><h2>Server or client</h2><p>In the Next.js App Router, components run on the server unless a file starts with <code>"use client"</code>. State and click handlers need the client. Keep that part small.</p>',
    ),
    rich(
      "<h2>Controlled inputs</h2><p>An input is <strong>controlled</strong> when state holds its value. The screen and your data can never disagree.</p>",
    ),
    code(
      "tsx",
      'const [name, setName] = useState("");\n\nreturn (\n  <>\n    <input value={name} onChange={(e) => setName(e.target.value)} />\n    <p>Hello {name || "stranger"}</p>\n  </>\n);',
    ),
    rich(
      "<h2>Sharing state</h2><p>If two components need the same value, move the state to their closest shared parent and pass it down. This is called <strong>lifting state up</strong>.</p>",
    ),
    code(
      "tsx",
      'function Page() {\n  const [query, setQuery] = useState("");\n  return (\n    <>\n      <SearchBox value={query} onChange={setQuery} />\n      <Results query={query} />\n    </>\n  );\n}',
    ),
    rich(
      "<h2>Effects are for the outside world</h2><p><code>useEffect</code> connects a component to something outside React, such as a timer or a browser event. Return a cleanup function so it is removed.</p>",
    ),
    code(
      "tsx",
      "useEffect(() => {\n  const id = setInterval(() => setSeconds((s) => s + 1), 1000);\n  return () => clearInterval(id); // cleanup\n}, []);",
    ),
    rich(
      "<p>You do not need an effect to calculate something from state, or to react to a click. Do the first during render and the second in the click handler.</p>",
    ),
    link(
      "React: State, a component's memory",
      "https://react.dev/learn/state-a-components-memory",
      "The official tutorial on useState.",
    ),
  ],
};
