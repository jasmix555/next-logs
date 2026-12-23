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
  return null;
}
