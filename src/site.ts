// Edit this file to rename the blog or change categories.
export const SITE = {
  title: 'Magnifico',
  description: 'Reviews of movies, series and games, plus updates on the books I am writing.',
  author: 'André Sonzzini',
};

export const CATEGORY_IDS = ['movies', 'series', 'games', 'books', 'writing'] as const;
export type CategoryId = (typeof CATEGORY_IDS)[number];

export const CATEGORIES: Record<CategoryId, { label: string; color: string }> = {
  movies: { label: 'Movies', color: '#E5484D' },
  series: { label: 'Series', color: '#3A36E0' },
  games: { label: 'Games', color: '#12A594' },
  books: { label: 'Books', color: '#E09B12' },
  writing: { label: 'Writing updates', color: '#8E4EC6' },
};
