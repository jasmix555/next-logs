// Seeds microCMS. Safe to re-run: every item has a fixed ID and is updated in place.
//
//   npm run seed -- --dry-run   check the content locally, no network
//   npm run seed -- --refs      images, categories, tags, authors only
//   npm run seed                the above + posts and site settings (skips the 2 admin-UI posts)
//   npm run seed -- --all       include the 2 admin-UI posts
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { setTimeout as sleep } from "node:timers/promises";
import sharp from "sharp";
import {
  authors,
  categories,
  photos,
  posts,
  siteSettings,
  tags,
  type Block,
  type Post,
} from "./content.ts";

const args = new Set(process.argv.slice(2));

// ---- local check ---------------------------------------------------------

function check() {
  const ids = (list: readonly { id: string }[]) =>
    new Set(list.map((x) => x.id));
  const known = {
    category: ids(categories),
    author: ids(authors),
    post: ids(posts),
    tag: new Set<string>(tags.map(([id]) => id)),
  };
  const fail = (message: string) => {
    throw new Error(message);
  };
  if (
    categories.length !== 5 ||
    tags.length !== 12 ||
    authors.length !== 3 ||
    posts.length !== 12
  )
    fail("Expected 5 categories, 12 tags, 3 authors, 12 posts");
  if (known.post.size !== posts.length) fail("Duplicate post ID");
  for (const p of posts) {
    if (p.title.length > 120)
      fail(`${p.id}: title is ${p.title.length} characters (max 120)`);
    if (p.excerpt.length > 200)
      fail(`${p.id}: excerpt is ${p.excerpt.length} characters (max 200)`);
    if (!known.category.has(p.category) || !known.author.has(p.author))
      fail(`${p.id}: unknown category or author`);
    if (p.tags.some((t) => !known.tag.has(t))) fail(`${p.id}: unknown tag`);
    if (p.related.some((r) => !known.post.has(r) || r === p.id))
      fail(`${p.id}: bad related post`);
  }
  const used = new Set(posts.flatMap((p) => p.body.map((b) => b.fieldId)));
  const missing = posts.filter((p) => p.eyecatch && !photos[p.id]);
  if (missing.length) fail(`No photo for ${missing.map((p) => p.id)}`);
  if (used.size !== 6) fail(`Only ${used.size} of 6 block types are used`);
}

// ---- images ----------------------------------------------------------------

const palette = [
  "#334155",
  "#b91c1c",
  "#b45309",
  "#15803d",
  "#1d4ed8",
  "#7e22ce",
];

const svg = (w: number, h: number, shapes: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><rect width="100%" height="100%" fill="#f1f5f9"/>${shapes}</svg>`;

// Simple geometric art. The seed number only changes colors and positions.
const art = (seed: number, w: number, h: number) =>
  svg(
    w,
    h,
    [0, 1, 2, 3]
      .map(
        (i) =>
          `<circle cx="${((seed * 137 + i * 311) % 90) * (w / 100) + w * 0.05}" cy="${((seed * 71 + i * 173) % 80) * (h / 100) + h * 0.1}" r="${h * (0.14 + i * 0.07)}" fill="${palette[(seed + i) % palette.length]}" fill-opacity="0.75"/>`,
      )
      .join(""),
  );

function drawings(): Record<string, string> {
  const list: Record<string, string> = {
    "figure-scale": svg(
      1200,
      630,
      [4, 8, 12, 16, 24, 32, 48, 64]
        .map(
          (v, i) =>
            `<rect x="100" y="${55 + i * 68}" width="${v * 15}" height="44" rx="6" fill="#334155"/>`,
        )
        .join(""),
    ),
    "figure-container": svg(
      1200,
      630,
      `<rect x="60" y="90" width="300" height="450" rx="16" fill="#334155"/><rect x="420" y="90" width="720" height="450" rx="16" fill="#cbd5e1"/><rect x="450" y="120" width="240" height="390" rx="10" fill="#334155"/><rect x="720" y="120" width="390" height="390" rx="10" fill="#64748b"/>`,
    ),
  };
  authors.forEach((a, i) => (list[a.id] = art(i + 3, 400, 400)));
  return list;
}

// ---- microCMS --------------------------------------------------------------

function env(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Missing ${name} in .env.local`);
  return value;
}

// Never put the key or request headers into a log or an error message.
async function send(
  url: string,
  init: RequestInit,
): Promise<{ ok: boolean; status: number; text: string }> {
  for (let attempt = 1; ; attempt++) {
    const res = await fetch(url, {
      ...init,
      headers: {
        ...init.headers,
        "X-MICROCMS-API-KEY": env("MICROCMS_SEED_API_KEY"),
      },
    });
    if (res.status === 429 && attempt < 5) {
      await sleep(2000 * attempt);
      continue;
    }
    return { ok: res.ok, status: res.status, text: await res.text() };
  }
}

async function write(method: "PUT" | "PATCH", path: string, body: object) {
  await sleep(250); // write limit is 5 requests per second
  return send(
    `https://${env("MICROCMS_SERVICE_DOMAIN")}.microcms.io/api/v1/${path}`,
    {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    },
  );
}

// Update if the ID exists, otherwise create it with that ID.
async function upsert(
  endpoint: string,
  id: string,
  body: object,
  draft = false,
) {
  const path = `${endpoint}/${id}${draft ? "?status=draft" : ""}`;
  const patched = await write("PATCH", path, body);
  if (patched.ok) return console.log(`saved ${endpoint}/${id}`);
  if (patched.status === 401 || patched.status === 403)
    throw new Error(
      `Seed key lacks permission (${patched.status}) on ${endpoint}`,
    );
  const put = await write("PUT", path, body);
  if (!put.ok)
    throw new Error(
      `${endpoint}/${id}: PATCH ${patched.status} ${patched.text} / PUT ${put.status} ${put.text}`,
    );
  console.log(`created ${endpoint}/${id}`);
}

// Uploaded URLs are remembered so a re-run does not upload duplicates.
const cacheFile = new URL("./media-cache.json", import.meta.url);

// Plain fetch: the microCMS key must never go to Unsplash.
async function download(id: string): Promise<Blob> {
  const res = await fetch(
    `https://images.unsplash.com/photo-${id}?w=1200&h=630&fit=crop&fm=jpg&q=80`,
  );
  if (!res.ok) throw new Error(`Unsplash ${id}: ${res.status}`);
  return res.blob();
}

async function toPng(markup: string): Promise<Blob> {
  const png = await sharp(Buffer.from(markup)).png().toBuffer();
  return new Blob([new Uint8Array(png)], { type: "image/png" });
}

async function uploadImages(): Promise<Record<string, string>> {
  const urls: Record<string, string> = existsSync(cacheFile)
    ? JSON.parse(readFileSync(cacheFile, "utf8"))
    : {};
  const sources = [
    ...Object.entries(drawings()).map(([name, markup]) => ({
      name,
      file: `${name}.png`,
      load: () => toPng(markup),
    })),
    ...Object.entries(photos).map(([name, { id }]) => ({
      name,
      file: `${name}.jpg`,
      load: () => download(id),
    })),
  ];
  for (const { name, file, load } of sources) {
    if (urls[name]) continue;
    await sleep(1100); // management API limit is 10 requests per 10 seconds
    const form = new FormData();
    form.append("file", await load(), file);
    const res = await send(
      `https://${env("MICROCMS_SERVICE_DOMAIN")}.microcms-management.io/api/v1/media`,
      { method: "POST", body: form },
    );
    if (!res.ok) throw new Error(`Upload ${name}: ${res.status} ${res.text}`);
    urls[name] = (JSON.parse(res.text) as { url: string }).url;
    writeFileSync(cacheFile, JSON.stringify(urls, null, 2) + "\n");
    console.log(`uploaded ${file}`);
  }
  return urls;
}

const toBlock = (block: Block, urls: Record<string, string>) =>
  block.fieldId === "imageWithCaption"
    ? { ...block, image: urls[block.image] }
    : block;

const toPost = (p: Post, urls: Record<string, string>) => ({
  title: p.title,
  excerpt: p.excerpt,
  ...(p.eyecatch && { eyecatch: urls[p.id] }),
  category: p.category,
  tags: p.tags,
  author: p.author,
  featured: p.featured ?? false,
  difficulty: [p.difficulty], // select fields are always arrays
  readingTime: p.readingTime,
  body: p.body.map((b) => toBlock(b, urls)),
});

// ---- run -------------------------------------------------------------------

check();
if (args.has("--dry-run")) {
  for (const markup of Object.values(drawings()))
    await sharp(Buffer.from(markup)).png().toBuffer();
  console.log(
    `OK: ${posts.length} posts, ${Object.keys(drawings()).length} drawings render, ${Object.keys(photos).length} photos listed`,
  );
} else {
  const urls = await uploadImages();
  for (const [i, c] of categories.entries())
    await upsert("categories", c.id, {
      name: c.name,
      description: c.description,
      color: [c.color],
      displayOrder: i + 1,
    });
  for (const [id, name] of tags) await upsert("tags", id, { name });
  for (const { id, ...a } of authors)
    await upsert("authors", id, { ...a, avatar: urls[id] });

  if (!args.has("--refs")) {
    for (const p of posts)
      if (!p.viaUi || args.has("--all"))
        await upsert("blogs", p.id, toPost(p, urls), p.draft);
    // Second pass: a post can only point at posts that already exist.
    for (const p of posts)
      if (p.related.length)
        await upsert("blogs", p.id, { relatedPosts: p.related }, p.draft);

    const { featured, ...settings } = siteSettings;
    const res = await write("PATCH", "site-settings", {
      ...settings,
      defaultOgImage: urls["og-default"],
      featuredPosts: featured,
    });
    if (!res.ok) throw new Error(`site-settings: ${res.status} ${res.text}`);
    console.log("updated site-settings");
  }
}
