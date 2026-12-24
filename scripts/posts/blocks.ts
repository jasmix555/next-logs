// Block types and the small helpers every post file uses.
// A "discriminated union": `fieldId` tells TypeScript which other properties exist.
export type Block =
  | { fieldId: "richText"; content: string }
  | {
      fieldId: "codeBlock";
      filename?: string;
      language: [string];
      code: string;
    }
  | {
      fieldId: "callout";
      type: ["info" | "warning" | "tip"];
      title?: string;
      text: string;
    }
  | {
      fieldId: "imageWithCaption";
      image: string;
      alt: string;
      caption?: string;
      width: ["normal" | "wide" | "full"];
    }
  | { fieldId: "quote"; text: string; source?: string; sourceUrl?: string }
  | { fieldId: "linkCard"; title: string; url: string; description?: string };

export type Post = {
  id: string; // content ID = URL slug
  title: string;
  excerpt: string;
  category: string;
  tags: string[];
  author: string;
  related: string[];
  difficulty: "beginner" | "intermediate" | "advanced";
  readingTime: number;
  eyecatch?: boolean;
  featured?: boolean;
  draft?: boolean;
  viaUi?: boolean; // typed by hand in the admin UI; the script skips it unless --all
  body: Block[];
};

export const rich = (content: string): Block => ({
  fieldId: "richText",
  content,
});
export const code = (
  language: string,
  source: string,
  filename?: string,
): Block => ({
  fieldId: "codeBlock",
  language: [language],
  code: source,
  filename,
});
export const callout = (
  type: "info" | "warning" | "tip",
  title: string,
  text: string,
): Block => ({ fieldId: "callout", type: [type], title, text });
// `image` is a local image name here; seed.ts swaps it for the uploaded URL.
export const figure = (
  image: string,
  alt: string,
  caption: string,
  width: "normal" | "wide" | "full" = "normal",
): Block => ({
  fieldId: "imageWithCaption",
  image,
  alt,
  caption,
  width: [width],
});
export const quote = (
  text: string,
  source: string,
  sourceUrl: string,
): Block => ({
  fieldId: "quote",
  text,
  source,
  sourceUrl,
});
export const link = (
  title: string,
  url: string,
  description: string,
): Block => ({
  fieldId: "linkCard",
  title,
  url,
  description,
});
