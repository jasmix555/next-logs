import type { MicroCMSContent, MicroCMSImage } from "@/lib/microcms/types";

export type Author = MicroCMSContent & {
  name: string;
  role: string;
  avatar?: MicroCMSImage;
  bio: string;
  xUrl?: string;
  githubUrl?: string;
  websiteUrl?: string;
};
