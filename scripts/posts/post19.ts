import { rich, type Post } from "./blocks.ts";

export const post19: Post = {
  id: "view-transitions-notes",
  title: "View transitions: notes in progress",
  excerpt:
    "Unfinished notes on animating between pages with the View Transitions API.",
  category: "css",
  tags: ["motion", "css"],
  author: "theo-alvarez",
  related: ["reduced-motion"],
  difficulty: "advanced",
  readingTime: 1,
  eyecatch: true,
  draft: true,
  body: [
    rich(
      "<p>Draft. The browser snapshots the old state, you update the DOM, and it animates between the two. To check next: how this behaves with streamed content.</p>",
    ),
  ],
};
