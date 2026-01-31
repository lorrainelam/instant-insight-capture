
export interface Snippet {
  id: string;
  content: string;
  sourceUrl?: string;
  title: string;
  summary: string;
  tags: string[];
  createdAt: number;
  category: string;
}

export interface AIParsedSnippet {
  title: string;
  summary: string;
  tags: string[];
  category: string;
}

export type SortOption = 'newest' | 'oldest' | 'alphabetical';
