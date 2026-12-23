import type { MicroCMSContent } from "@/lib/microcms/types";

export type Category = MicroCMSContent & {
  name: string;
  description?: string;
  color?: string[]; // select fields are always arrays
  displayOrder?: number;
};
