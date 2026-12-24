import { rich, code, callout, link, type Post } from "./blocks.ts";

export const post20: Post = {
  id: "animation-motion-gsap",
  title: "Animation in React: CSS, Motion or GSAP?",
  excerpt:
    "Three tools, what each is best at, and working React examples for hover, enter and exit, layout changes, timelines and scrolling.",
  category: "react",
  tags: ["react", "motion", "performance"],
  author: "theo-alvarez",
  related: ["reduced-motion", "react-state-and-rendering"],
  difficulty: "intermediate",
  readingTime: 4,
  eyecatch: true,
  featured: true,
  body: [
    rich(
      "<p>Animation should explain something: this opened, that moved there, your click was received. Start with the smallest tool that does the job.</p><h2>Which tool when</h2><ul><li><strong>CSS</strong>: hover, focus, simple fades. No JavaScript, no download.</li><li><strong>Motion</strong> (the new name of Framer Motion): things that appear and disappear with React state, lists that reorder, drag, springs.</li><li><strong>GSAP</strong>: long sequences with exact timing, scroll storytelling, SVG and canvas work.</li></ul><h2>CSS first</h2>",
    ),
    code(
      "css",
      ".card {\n  transition: transform 200ms ease-out;\n}\n.card:hover {\n  transform: translateY(-4px);\n}",
    ),
    rich(
      "<h2>Motion: animation that follows state</h2><p>You describe where things should be, and Motion works out the movement. React removes an element from the page at once, so it cannot animate on the way out by itself. <code>AnimatePresence</code> keeps it until the exit finishes.</p>",
    ),
    code(
      "tsx",
      '"use client";\nimport { AnimatePresence, motion } from "motion/react";\nimport { useState } from "react";\n\nexport function Notice() {\n  const [open, setOpen] = useState(false);\n\n  return (\n    <>\n      <button onClick={() => setOpen(!open)}>Toggle</button>\n      <AnimatePresence>\n        {open && (\n          <motion.p\n            initial={{ opacity: 0, y: 8 }} // start\n            animate={{ opacity: 1, y: 0 }} // end\n            exit={{ opacity: 0, y: 8 }} // when removed\n          >\n            Saved\n          </motion.p>\n        )}\n      </AnimatePresence>\n    </>\n  );\n}',
      "Notice.tsx",
    ),
    rich(
      "<p>Two more useful props: <code>layout</code> animates an element to its new place when a list reorders, and <code>whileInView</code> starts an animation when it scrolls into sight.</p><h2>GSAP: a director with a timeline</h2><p>A <strong>timeline</strong> is a script of steps. Each step starts after the one before, and you can pause, reverse or scrub the whole thing. In React, use the <code>useGSAP</code> hook: it cleans up the animations when the component goes away.</p>",
    ),
    code(
      "tsx",
      '"use client";\nimport { useRef } from "react";\nimport gsap from "gsap";\nimport { useGSAP } from "@gsap/react";\n\ngsap.registerPlugin(useGSAP);\n\nexport function Hero() {\n  const box = useRef<HTMLDivElement>(null);\n\n  useGSAP(\n    () => {\n      gsap\n        .timeline()\n        .from("h1", { y: 24, opacity: 0, duration: 0.6 })\n        .from("li", { y: 12, opacity: 0, stagger: 0.1 }, "-=0.2");\n    },\n    { scope: box }, // "h1" means the h1 inside this box only\n  );\n\n  return (\n    <div ref={box}>\n      <h1>Next Logs</h1>\n      <ul>\n        <li>React</li>\n        <li>CSS</li>\n      </ul>\n    </div>\n  );\n}',
      "Hero.tsx",
    ),
    rich(
      "<h2>Scroll-linked animation</h2><p>GSAP's ScrollTrigger ties progress to the scroll position. <code>scrub</code> means the animation moves as you scroll and goes back when you scroll up.</p>",
    ),
    code(
      "ts",
      'gsap.registerPlugin(ScrollTrigger);\n\ngsap.to(".progress", {\n  scaleX: 1,\n  ease: "none",\n  scrollTrigger: {\n    trigger: "article",\n    start: "top top",\n    end: "bottom bottom",\n    scrub: true,\n  },\n});',
    ),
    rich(
      "<h2>Keep it smooth</h2><ul><li>Animate <code>transform</code> and <code>opacity</code>. Changing width, height or top makes the browser recalculate the layout on every frame.</li><li>Do not store every animation frame in React state. Let the library change the element directly.</li><li>Keep interface animations short, around 150 to 300 ms.</li></ul><h2>Best use cases</h2><ul><li>Modal, menu, toast: Motion.</li><li>Reordering a list, shared element between views: Motion.</li><li>Landing page intro with many steps: GSAP.</li><li>Pinned scrolling story: GSAP with ScrollTrigger.</li><li>Button hover: plain CSS.</li></ul>",
    ),
    callout(
      "warning",
      "Respect reduced motion",
      "Motion has useReducedMotion, GSAP has gsap.matchMedia(). Swap large movement for a fade or nothing.",
    ),
    link(
      "Motion for React",
      "https://motion.dev/docs/react",
      "Official guides and examples.",
    ),
    rich(
      "<h2>Words you will meet</h2><ul><li><strong>Duration</strong>: how long it takes.</li><li><strong>Easing</strong>: how speed changes. Ease-out starts fast and settles, which suits things arriving.</li><li><strong>Spring</strong>: motion described by stiffness and damping instead of a time.</li><li><strong>Stagger</strong>: a small delay between items.</li></ul><h2>Install</h2>",
    ),
    code(
      "bash",
      "npm install motion          # Motion\nnpm install gsap @gsap/react  # GSAP with its React hook",
    ),
    rich(
      '<h2>Server Components</h2><p>Animation needs the browser, so these files start with <code>"use client"</code>. Wrap only the animated piece and pass server content in as <code>children</code>. The rest of the page stays on the server.</p><h2>GSAP on click</h2><p>Animations created later, such as in a click handler, must be wrapped with <code>contextSafe</code> so they are cleaned up too.</p>',
    ),
    code(
      "tsx",
      'const box = useRef<HTMLDivElement>(null);\nconst { contextSafe } = useGSAP({ scope: box });\n\nconst spin = contextSafe(() => {\n  gsap.to(".icon", { rotation: "+=360" });\n});\n\nreturn (\n  <div ref={box}>\n    <button onClick={spin}>\n      <span className="icon">*</span> Spin\n    </button>\n  </div>\n);',
    ),
    rich(
      "<h2>Do not mix on one element</h2><p>If CSS, Motion and GSAP all change the same element's <code>transform</code>, they overwrite each other. Choose one per element.</p>",
    ),
    link(
      "GSAP with React",
      "https://gsap.com/resources/React/",
      "The useGSAP hook and cleanup.",
    ),
  ],
};
