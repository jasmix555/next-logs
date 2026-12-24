import { rich, code, callout, link, type Post } from "./blocks.ts";

export const post22: Post = {
  id: "git-branches",
  title: "Git branches and pull requests, step by step",
  excerpt:
    "Work on a feature without breaking main: create a branch, keep it up to date, open a pull request and clean up.",
  category: "git",
  tags: ["git", "tooling"],
  author: "theo-alvarez",
  related: ["git-push-pull-fetch", "git-commit-rules"],
  difficulty: "beginner",
  readingTime: 3,
  eyecatch: true,
  body: [
    rich(
      "<p>A <strong>branch</strong> is a separate line of saves. <code>main</code> is the version that works. A new branch is a copy of the recipe where you can experiment without spoiling dinner.</p><h2>Create and switch</h2>",
    ),
    code(
      "bash",
      "git switch main\ngit pull                        # start from the newest code\ngit switch -c feat/search-box   # create a branch and move to it\ngit branch                      # list branches",
    ),
    rich(
      "<h2>Name it so others understand</h2><ul><li><code>feat/search-box</code>: something new</li><li><code>fix/login-error</code>: a repair</li><li><code>docs/readme</code>: documentation</li></ul><h2>Publish it</h2><p>The first push needs <code>-u</code>, which remembers where this branch goes. After that, <code>git push</code> is enough.</p>",
    ),
    code("bash", "git push -u origin feat/search-box"),
    rich(
      "<h2>The pull request</h2><p>A pull request (PR) asks: please review my branch and join it into main. Write what changed, why, and how to test it. Small PRs get better reviews than huge ones.</p><h2>Keeping up with main</h2>",
    ),
    code(
      "bash",
      "git fetch\ngit merge origin/main   # bring main into your branch",
    ),
    rich(
      "<h2>Merge or rebase</h2><p><code>merge</code> joins two histories and keeps both as they happened. <code>rebase</code> rewrites your commits so they start from the newest main, which gives a straight line.</p><p>Simple rule: do not rebase commits that other people already use. If you rebased your own pushed branch, push with <code>--force-with-lease</code>, which stops if someone else added work.</p><h2>After the merge</h2>",
    ),
    code(
      "bash",
      "git switch main\ngit pull\ngit branch -d feat/search-box   # delete the finished branch",
    ),
    callout(
      "tip",
      "Half-done work",
      "git stash puts your unfinished edits aside so you can switch branches. git stash pop brings them back.",
    ),
    rich(
      "<h2>A full example</h2><p>You want to add a search box. You create the branch, make two small commits, publish it and open a PR.</p>",
    ),
    code(
      "bash",
      'git switch -c feat/search-box\n# edit files\ngit add src/search.tsx\ngit commit -m "feat: add search form"\n# edit more\ngit add src/results.tsx\ngit commit -m "feat: show search results"\ngit push -u origin feat/search-box',
    ),
    rich(
      "<p>GitHub then offers a button to open the pull request. A reviewer leaves comments. You fix them with new commits and push again; the PR updates by itself.</p><h2>A PR description that helps</h2>",
    ),
    code(
      "text",
      'What: adds a search box to the blog list.\nWhy: readers could not find older posts.\nTest: open /blog, type "css", press Enter.',
    ),
    rich(
      "<h2>Common mistakes</h2><ul><li>Committing on main by accident. Run <code>git switch -c new-name</code> to take your work to a branch. The commit stays on your local main too, so reset main before pushing it.</li><li>Keeping one branch open for weeks. Conflicts grow. Merge small pieces often.</li><li>Branching from another unfinished branch without meaning to. Switch to main first.</li></ul>",
    ),
    link(
      "GitHub flow",
      "https://docs.github.com/en/get-started/using-github/github-flow",
      "Branch, commit, pull request, merge.",
    ),
  ],
};
