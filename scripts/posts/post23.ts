import { rich, code, callout, link, type Post } from "./blocks.ts";

export const post23: Post = {
  id: "git-commit-rules",
  title: "Commit rules: write history people can read",
  excerpt:
    "What belongs in one commit, how to write the message, the Conventional Commits prefixes and a few team rules worth having.",
  category: "git",
  tags: ["git", "tooling"],
  author: "theo-alvarez",
  related: ["git-push-pull-fetch", "git-branches"],
  difficulty: "beginner",
  readingTime: 3,
  eyecatch: true,
  body: [
    rich(
      '<p>Months from now someone will ask why a line exists. The commit history is the answer, if it was written for a reader.</p><h2>One commit, one idea</h2><p>A commit should do one thing that you can describe in one sentence. If the sentence needs "and", split it. A small commit is easy to review and easy to revert.</p>',
    ),
    code("bash", "git add -p   # choose changes piece by piece"),
    rich(
      "<h2>Conventional Commits</h2><p>A common style starts the message with a type.</p><ul><li><code>feat</code>: a new feature</li><li><code>fix</code>: a bug fix</li><li><code>docs</code>: documentation</li><li><code>style</code>: formatting only</li><li><code>refactor</code>: same behaviour, better code</li><li><code>test</code>: tests</li><li><code>chore</code>: setup and maintenance</li></ul>",
    ),
    code(
      "text",
      "feat: add search to the blog list\n\nPeople could not find older posts.\nThe search uses the CMS q parameter.",
    ),
    rich(
      '<h2>A good message</h2><ul><li>First line short, about 50 characters.</li><li>Say what the commit does: "add", "fix", "remove".</li><li>Leave a blank line, then explain <em>why</em>. The code already shows how.</li></ul><p>"update" and "fix stuff" tell the reader nothing.</p><h2>Before you commit</h2><ol><li>Read <code>git diff --staged</code>.</li><li>Run the type check, lint and tests.</li><li>Remove debug logs.</li><li>Check no key or password is included.</li></ol><h2>Team rules worth agreeing on</h2><ul><li>Nobody pushes straight to main.</li><li>Every change has a PR with one reviewer.</li><li>Checks must pass before merging.</li></ul>',
    ),
    callout(
      "tip",
      "Let GitHub enforce it",
      "Branch protection rules can require reviews and passing checks, so the rules do not depend on memory.",
    ),
    rich("<h2>Before and after</h2>"),
    code(
      "text",
      "Before:\n  update\n  fix\n  fix again\n  final\n\nAfter:\n  feat: add search to the blog list\n  fix: keep search words when changing page\n  test: cover empty search results",
    ),
    rich(
      "<p>The second history tells a story. You can find where a bug started and undo only that step.</p><h2>Breaking changes</h2><p>If others must change their code because of yours, say so. Conventional Commits uses <code>!</code> after the type, plus a footer that explains what to do.</p>",
    ),
    code(
      "text",
      "feat!: rename the slug field to id\n\nBREAKING CHANGE: links must use post.id.",
    ),
    rich(
      '<h2>Tidying before you share</h2><p>Small "oops" commits can be joined before the PR, or the whole PR can be squashed into one commit when merging. Teams usually pick one way. Do not rewrite commits that others already use.</p><h2>Hooks</h2><p>A tool can run checks before each commit, so broken code is stopped early. Keep those checks fast, or people will skip them.</p>',
    ),
    link(
      "Conventional Commits",
      "https://www.conventionalcommits.org/en/v1.0.0/",
      "The full specification.",
    ),
  ],
};
