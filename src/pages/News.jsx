import { ProgramSection } from '../components/program/ProgramPage';
import EditorialPage from '../components/content/EditorialPage';
import CategoryEntries from '../components/content/CategoryEntries';
import { news, newsCategories } from '../data/news';

const latestNews = [...news].sort((first, second) => second.date.localeCompare(first.date));

function newsRoute(id) {
    return '/news/' + encodeURIComponent(id);
}

export default function News() {
    return (
        <EditorialPage variant="news" title="Новости" description="Объявления, события и публикации о направлении Software Engineering.">
            <div className="editorial-reveal">
                <ProgramSection id="news-list" title="Все публикации">
                    <CategoryEntries
                        entries={latestNews} kind="news"
                        categories={newsCategories}
                        allLabel="Все категории"
                        emptyMessage="Новости пока не опубликованы."
                        layout="rows"
                        getRoute={newsRoute}
                    />
                </ProgramSection>
            </div>
        </EditorialPage>
    );
}
