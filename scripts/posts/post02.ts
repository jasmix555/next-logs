import { rich, code, link, type Post } from "./blocks.ts";

export const post02: Post = {
  id: "feature-folder-structure",
  title: "Folder structure: group by feature, not by file type",
  excerpt:
    "Where should a file go? A structure with three layers and one rule about who can import whom, explained with a real blog.",
  category: "react",
  tags: ["react", "nextjs", "tooling"],
  author: "theo-alvarez",
  related: ["connecting-to-an-api", "why-typescript"],
  difficulty: "intermediate",
  readingTime: 3,
  eyecatch: true,
  featured: true,
  body: [
    rich(
      '<p>A folder structure answers two questions: where do I put this, and where do I find it later? If the team has to think hard about either one, the structure is not helping.</p><h2>Grouping by type</h2><p>Many projects start with folders named <code>components</code>, <code>hooks</code>, <code>types</code> and <code>utils</code>. It feels tidy. But to change one thing, such as how posts look, you open four folders, and each is full of unrelated files.</p><h2>Grouping by feature</h2><p>Put everything about one subject in one place. A kitchen is arranged this way: the coffee, the filters and the cups sit together, not "all containers on one shelf".</p>',
    ),
    code(
      "bash",
      "src/\n  app/          # pages and routes only\n  features/\n    blog/\n      api/        # reading posts from the CMS\n      components/ # post cards, post body\n      lib/        # helpers used only by the blog\n      types.ts\n      index.ts    # what other folders may use\n    author/\n    category/\n  components/   # shared: header, pagination\n  lib/          # shared: the CMS client\n  config/       # shared: env and site settings",
      "folders",
    ),
    rich(
      "<h2>The one-way rule</h2><p>Imports point in one direction: <code>app</code> may use <code>features</code>, and <code>features</code> may use the shared folders. Never the other way.</p><ul><li>A page can import the blog feature.</li><li>The blog feature cannot import a page.</li><li>A shared button cannot know that blogs exist.</li></ul><p>Why? If shared code depends on a feature and the feature depends on shared code, you have a circle. You cannot change or delete one without breaking the other.</p><h2>The front door</h2><p>Each feature has an <code>index.ts</code> that lists what outsiders may use. Everything else is private, so you can rename and move it freely.</p>",
    ),
    code(
      "ts",
      '// The only file other code may import from this feature.\nexport { getPosts } from "./api/get-posts";\nexport { PostList } from "./components/post-list";\nexport type * from "./types";',
      "features/blog/index.ts",
    ),
    rich(
      "<h2>Let a tool enforce it</h2><p>A rule that lives only in someone's head is broken within a month. ESLint can fail the build when an import goes the wrong way.</p>",
    ),
    code(
      "js",
      '{\n  files: ["src/app/**"],\n  rules: {\n    "no-restricted-imports": ["error", {\n      patterns: [{\n        group: ["@/features/*/*"],\n        message: "Import from the feature\'s index: @/features/<name>.",\n      }],\n    }],\n  },\n}',
      "eslint.config.mjs",
    ),
    rich(
      "<h2>Folders that mean something in Next.js</h2><ul><li><code>page.tsx</code> makes a folder a web address.</li><li><code>[slug]</code> is a blank in the address, filled by the real value.</li><li><code>(home)</code> in brackets groups files without changing the address.</li><li><code>loading.tsx</code> shows while the page is being prepared.</li><li><code>api/.../route.ts</code> answers requests instead of showing a page.</li></ul><h2>Do not over-build</h2><p>A project with three pages does not need all of this. Start simple. Make a shared folder when a second feature really needs the same code, not before.</p>",
    ),
    link(
      "Next.js: Project structure",
      "https://nextjs.org/docs/app/getting-started/project-structure",
      "Every special file name in the App Router.",
    ),
  ],
};
