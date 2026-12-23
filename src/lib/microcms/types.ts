// Shapes microCMS adds to every response. Empty fields are omitted from the
// JSON, which is why optional fields are marked with `?`.

export type MicroCMSContent = {
  id: string;
  createdAt: string;
  updatedAt: string;
  publishedAt?: string;
  revisedAt?: string;
};

export type MicroCMSImage = {
  url: string;
  width: number;
  height: number;
};

export type MicroCMSList<T> = {
  contents: T[];
  totalCount: number;
  offset: number;
  limit: number;
};
