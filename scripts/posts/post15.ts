import { rich, code, callout, type Post } from "./blocks.ts";

export const post15: Post = {
  id: "reduced-motion",
  title: "Motion that respects reduced-motion settings",
  excerpt:
    "Some people get dizzy from movement. Their system tells you, and honouring it takes a few lines.",
  category: "accessibility",
  tags: ["motion", "a11y"],
  author: "priya-nair",
  related: ["focus-visible"],
  difficulty: "beginner",
  readingTime: 2,
  body: [
    rich(
      "<p>Operating systems offer a setting to reduce motion. Browsers expose it as a media query. Keep the information, drop the travel: a fade is usually fine where a slide is not.</p><h2>In CSS</h2>",
    ),
    code(
      "css",
      "@media (prefers-reduced-motion: reduce) {\n  .reveal {\n    transform: none;\n    transition: opacity 200ms;\n  }\n}",
    ),
    rich("<h2>In React with Motion</h2>"),
    code(
      "tsx",
      '"use client";\nimport { motion, useReducedMotion } from "motion/react";\n\nexport function Lift({ children }: { children: React.ReactNode }) {\n  const reduce = useReducedMotion();\n  return (\n    <motion.div whileHover={reduce ? undefined : { y: -4 }}>\n      {children}\n    </motion.div>\n  );\n}',
      "lift.tsx",
    ),
    rich(
      "<p>To test it on Windows, open Settings, then Accessibility, then Visual effects, and turn off Animation effects.</p>",
    ),
    callout(
      "info",
      "Reduce, not remove",
      'Feedback still matters. A colour change on hover says "this can be clicked" without moving anything.',
    ),
    rich(
      "<h2>Why it matters</h2><p>For some people, large movement on screen causes dizziness or nausea. Parallax, zooming and things flying across the page are the usual causes.</p><h2>The safer way round</h2><p>Instead of removing motion for some, add it only for those who have not asked for less.</p>",
    ),
    code(
      "css",
      "@media (prefers-reduced-motion: no-preference) {\n  .card { transition: transform 200ms; }\n  .card:hover { transform: translateY(-4px); }\n}",
    ),
    rich("<h2>In GSAP</h2>"),
    code(
      "ts",
      'const mm = gsap.matchMedia();\n\nmm.add("(prefers-reduced-motion: no-preference)", () => {\n  gsap.from(".hero", { y: 40, opacity: 0 });\n});',
    ),
    rich(
      "<h2>Also check</h2><ul><li>Autoplaying video or carousels need a pause button.</li><li>Nothing should flash more than three times a second.</li><li>Information must not exist only in the animation.</li></ul>",
    ),
    rich(
      "<h2>Worked example: a slide-in panel</h2><p>A menu slides in from the right. For people who asked for less motion, it should still appear, but fade in place.</p>",
    ),
    code(
      "tsx",
      '"use client";\nimport { motion, useReducedMotion } from "motion/react";\n\nexport function Panel({ children }: { children: React.ReactNode }) {\n  const reduce = useReducedMotion();\n  return (\n    <motion.aside\n      initial={{ opacity: 0, x: reduce ? 0 : 300 }}\n      animate={{ opacity: 1, x: 0 }}\n    >\n      {children}\n    </motion.aside>\n  );\n}',
      "Panel.tsx",
    ),
    rich(
      '<h2>Testing without changing your computer</h2><p>In Chrome or Edge developer tools, open the Rendering panel and choose Emulate CSS media feature prefers-reduced-motion. You can switch back and forth while you watch.</p><h2>Deciding what to keep</h2><p>Ask what the movement tells the person. If it says "this came from over there", a fade says "this is new" well enough. If it says nothing, delete it for everyone.</p>',
    ),
  ],
};
