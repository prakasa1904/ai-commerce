import { createFileRoute } from '@tanstack/react-router';
import CategoryListPage from '../../modules/category/CategoryListPage';
export const Route = createFileRoute('/cat/')({
  validateSearch: (search: Record<string, unknown>): { q: string } => ({ q: typeof search.q === 'string' ? search.q : '' }),
  component: () => {
    const { q } = Route.useSearch();
    return <CategoryListPage query={q} />;
  },
});
