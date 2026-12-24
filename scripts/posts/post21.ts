import { rich, code, callout, link, type Post } from "./blocks.ts";

export const post21: Post = {
  id: "git-push-pull-fetch",
  title: "Git basics: commit, fetch, pull and push",
  excerpt:
    "Where your code lives at each step, what every daily command really does, and how to get out of the common messes.",
  category: "git",
  tags: ["git", "tooling"],
  author: "theo-alvarez",
  related: ["git-branches", "git-commit-rules"],
  difficulty: "beginner",
  readingTime: 3,
  eyecatch: true,
  featured: false,
  body: [
    rich(
      "<p>Git keeps a history of your project, like save points in a game. GitHub is a website that stores a copy of that history so others can reach it. Git works without GitHub.</p><h2>Four places</h2><ol><li><strong>Working folder</strong>: the files you are editing.</li><li><strong>Staging area</strong>: the changes you picked for the next save.</li><li><strong>Local repository</strong>: your saved commits, on your computer.</li><li><strong>Remote</strong>: the copy on GitHub, usually called <code>origin</code>.</li></ol><p>It works like sending a parcel: you choose what goes in the box, seal it, then post it.</p><h2>The daily loop</h2>",
    ),
    code(
      "bash",
      'git status                      # what changed?\ngit diff                        # show the changes\ngit add src/app/page.tsx        # choose what to save\ngit commit -m "fix: home title" # save it locally\ngit push                        # send it to GitHub',
    ),
    rich(
      "<h2>fetch and pull</h2><p><code>fetch</code> downloads news from GitHub and changes none of your files. It is safe at any time. <code>pull</code> is fetch plus joining those commits into your current branch.</p>",
    ),
    code(
      "bash",
      "git fetch\ngit log HEAD..origin/main --oneline  # what is new on GitHub?\ngit pull                             # bring it into my branch",
    ),
    rich(
      "<h2>When push is rejected</h2><p>If someone pushed before you, GitHub refuses your push because it would lose their work. Pull first, fix any conflict, then push again.</p><h2>Conflicts</h2><p>A conflict means two people changed the same lines and Git will not guess. It marks the file like this.</p>",
    ),
    code(
      "text",
      '<<<<<<< HEAD\nconst title = "Next Logs";\n=======\nconst title = "Next Blog";\n>>>>>>> origin/main',
    ),
    rich(
      "<p>The top part is yours, the bottom is theirs. Edit the file to what it should be, delete the three marker lines, then <code>git add</code> it and commit.</p><h2>Undoing things</h2>",
    ),
    code(
      "bash",
      "git restore --staged page.tsx  # unpick a file, keep the edits\ngit restore page.tsx           # throw away edits (cannot be undone)\ngit commit --amend             # fix the last commit, before pushing\ngit revert abc1234             # new commit that cancels an old one",
    ),
    callout(
      "warning",
      "Never commit secrets",
      "Put .env files in .gitignore before the first commit. If a key was pushed, deleting the file is not enough, because history keeps it. Create a new key and disable the old one.",
    ),
    rich("<h2>First time setup</h2>"),
    code(
      "bash",
      'git config --global user.name "Your Name"\ngit config --global user.email "you@example.com"\n\ngit clone <repository-url>  # copy an existing project\ngit init                    # or start a new one here',
    ),
    rich("<h2>Reading the history</h2>"),
    code(
      "bash",
      "git log --oneline --graph  # short history with branches\ngit show abc1234           # one commit's changes\ngit blame page.tsx         # who last changed each line",
    ),
    rich(
      "<h2>A worked day</h2><ol><li>Morning: <code>git pull</code> to get your team's work.</li><li>Make one change and test it.</li><li><code>git status</code> and <code>git diff</code> to check it.</li><li><code>git add</code> and <code>git commit</code>.</li><li>Repeat, then <code>git push</code> before you stop, so the work is not only on your computer.</li></ol><h2>Words that confuse people</h2><ul><li><code>HEAD</code>: where you are now.</li><li><code>origin</code>: the default name of the remote.</li><li><code>origin/main</code>: your computer's memory of GitHub's main, updated by fetch.</li></ul>",
    ),
    link(
      "Pro Git book",
      "https://git-scm.com/book/en/v2",
      "Free and complete.",
    ),
  ],
};
