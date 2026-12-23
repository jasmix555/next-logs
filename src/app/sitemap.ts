import type { MetadataRoute } from "next";
import { SITE_URL } from "@/config/site";
import { getAllPostRefs } from "@/features/blog";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getAllPostRefs();
  // Only list archive pages that have at least one post.
  const archives = new Set(
    posts.flatMap((post) => [
      `/category/${post.category.id}`,
      `/author/${post.author.id}`,
      ...(post.tags ?? []).map((tag) => `/tag/${tag.id}`),
    ]),
  );

  return [
    ...["", "/blog", ...archives].map((path) => ({ url: SITE_URL + path })),
    ...posts.map((post) => ({
      url: `${SITE_URL}/blog/${post.id}`,
      lastModified: post.updatedAt,
    })),
  ];
}
