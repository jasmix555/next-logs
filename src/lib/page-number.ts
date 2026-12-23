/** `?page=` is user input: anything odd becomes page 1. */
export function toPageNumber(value: string | string[] | undefined): number {
  const page = Number(value);
  return Number.isInteger(page) && page > 0 && page <= 1000 ? page : 1;
}
