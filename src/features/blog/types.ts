import type { Author } from "@/features/author";
import type { Category } from "@/features/category";
import type { MicroCMSContent, MicroCMSImage } from "@/lib/microcms/types";

export type Tag = MicroCMSContent & { name: string };

// A discriminated union: `fieldId` tells TypeScript which shape a block is.
export type Block =
  | { fieldId: "richText"; content: string }
  | {
      fieldId: "codeBlock";
      filename?: string;
      language: string[];
      code: string;
    }
  | {
      fieldId: "callout";
      type: ("info" | "warning" | "tip")[];
      title?: string;
      text: string;
    }
  | {
      fieldId: "imageWithCaption";
      image: MicroCMSImage;
      alt: string;
      caption?: string;
      width: ("normal" | "wide" | "full")[];
    }
  | { fieldId: "quote"; text: string; source?: string; sourceUrl?: string }
  | { fieldId: "linkCard"; title: string; url: string; description?: string };

export type Seo = {
  fieldId: "seo";
  metaTitle?: string;
  metaDescription?: string;
  ogImage?: MicroCMSImage;
  noindex?: boolean;
};

export type Post = MicroCMSContent & {
  title: string;
  excerpt: string;
  eyecatch?: MicroCMSImage;
  category: Category;
  tags?: Tag[];
  author: Author;
  relatedPosts?: Post[];
  featured?: boolean;
  difficulty: ("beginner" | "intermediate" | "advanced")[];
  readingTime: number;
  body: Block[];
  seo?: Seo;
};

// What list views ask for. Keep in step with `fields` in the query.
export type PostSummary = Pick<
  Post,
  | "id"
  | "title"
  | "excerpt"
  | "category"
  | "eyecatch"
  | "publishedAt"
  | "readingTime"
>;

export type SiteSettings = {
  siteName: string;
  description: string;
  defaultOgImage?: MicroCMSImage;
  heroTitle: string;
  heroText?: string;
  featuredPosts?: { id: string }[];
};

export type TocItem = { id: string; text: string; level: 2 | 3 };
