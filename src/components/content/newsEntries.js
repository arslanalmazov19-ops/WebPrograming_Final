import { news } from '../../data/news';

export const latestNews = [...news].sort((first, second) => second.date.localeCompare(first.date));

export function newsRoute(id) {
    return '/news/' + encodeURIComponent(id);
}
