import sanitizeHtml from "sanitize-html";
import type { Block, TocItem } from "../types";

const safeUrl = (url = "") => (/^https?:\/\//i.test(url) ? url : "");

// Heading text for the table of contents. React escapes it again, so decode.
const plainText = (html: string) =>
  sanitizeHtml(html, { allowedTags: [], allowedAttributes: {} })
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">")
    .replaceAll("&quot;", '"')
    .replaceAll("&amp;", "&");

/** Sanitizes everything from the CMS and collects headings, before rendering. */
export function prepareBody(blocks: Block[]) {
  const toc: TocItem[] = [];

  const body = blocks.map((block): Block => {
    if (block.fieldId === "quote") {
      return { ...block, sourceUrl: safeUrl(block.sourceUrl) };
    }
    if (block.fieldId === "linkCard") {
      return { ...block, url: safeUrl(block.url) };
    }
    if (block.fieldId !== "richText") return block;

    const content = sanitizeHtml(block.content, {
      allowedTags: [...sanitizeHtml.defaults.allowedTags, "img"],
      allowedAttributes: {
        a: ["href", "target", "rel"],
        img: ["src", "alt", "width", "height"],
      },
      transformTags: {
        a: sanitizeHtml.simpleTransform("a", {
          target: "_blank",
          rel: "noopener noreferrer",
        }),
      },
    }).replace(
      /<h([23])>([\s\S]*?)<\/h\1>/g,
      (_, level: string, inner: string) => {
        const id = `section-${toc.length + 1}`;
        toc.push({ id, text: plainText(inner), level: level === "2" ? 2 : 3 });
        return `<h${level} id="${id}">${inner}</h${level}>`;
      },
    );
    return { ...block, content };
  });

  return { body, toc };
}
