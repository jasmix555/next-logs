import Image from "next/image";
import type { Block } from "../types";

/**
 * [JASON WRITES]
 * TODO: render each block with a component for its type (6 types, see ../types).
 * - Narrow on `block.fieldId`.
 * - Make TypeScript fail the build if a 7th type is added and not handled.
 * - richText `content` is already sanitized by prepareBody. Render it inside
 *   an element with className="rich-text".
 * - URLs in quote and linkCard are "" when they weren't safe.
 * - Select fields (language, type, width) are arrays.
 * - Stay a Server Component.
 */
export function BodyRenderer({ blocks }: { blocks: Block[] }) {
  return blocks.map((block, index) => {
    if (block.fieldId === "richText") {
      return (
        <div
          key={index}
          className="rich-text"
          dangerouslySetInnerHTML={{ __html: block.content }}
        />
      );
    } else if (block.fieldId === "codeBlock") {
      return (
        <div key={index}>
          <p>{block.filename}</p>
          <pre className="overflow-x-auto rounded-lg bg-neutral-100 p-4 text-sm">
            <code>{block.code}</code>
          </pre>
        </div>
      );
    } else if (block.fieldId === "callout") {
      return (
        <aside
          key={index}
          className="my-6 rounded-lg border-l-4 border-neutral-900 bg-neutral-100 p-4"
        >
          <p>{block.type[0]}</p>
          <p className="font-semibold">{block.title}</p>
          <p>{block.text}</p>
        </aside>
      );
    } else if (block.fieldId === "quote") {
      return (
        <blockquote
          key={index}
          className="my-6 border-l-4 border-neutral-300 pl-4 italic"
        >
          <p>{block.text}</p>
          <footer>
            {block.sourceUrl ? (
              <a
                href={block.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {block.source}
              </a>
            ) : (
              <p>{block.source}</p>
            )}
          </footer>
        </blockquote>
      );
    } else if (block.fieldId === "linkCard") {
      return (
        <a
          key={index}
          href={block.url}
          target="_blank"
          rel="noopener noreferrer"
          className="my-6 block rounded-lg border border-neutral-200 p-4 hover:bg-neutral-100"
        >
          <p className="font-semibold">{block.title}</p>
          <p>{block.description}</p>
        </a>
      );
    } else if (block.fieldId === "imageWithCaption") {
      return (
        <figure key={index} className="my-6">
          <Image
            src={block.image.url}
            width={block.image.width}
            height={block.image.height}
            alt={block.alt}
            className="h-auto w-full rounded-lg"
          />
          <figcaption className="mt-2 text-sm text-neutral-500">
            {block.caption}
          </figcaption>
        </figure>
      );
    }
    const forgotten: never = block;
    return forgotten; // any other kind: show nothing for now
  });
}
