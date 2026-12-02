import { useTranslation } from 'react-i18next';
import { ProgramSection } from '../components/program/ProgramPage';
import EditorialPage from '../components/content/EditorialPage';
import CategoryEntries from '../components/content/CategoryEntries';
import { news, newsCategories } from '../data/news';

const latestNews = [...news].sort((first, second) => second.date.localeCompare(first.date));

function newsRoute(id) {
    return '/news/' + encodeURIComponent(id);
}

export default function News() {
    const { t } = useTranslation();
    return (
        <EditorialPage variant="news" title={t('nav.news')} description={t('news.description')}>
            <div className="editorial-reveal">
                <ProgramSection id="news-list" title={t('news.all')}>
                    <CategoryEntries
                        entries={latestNews} kind="news"
                        categories={newsCategories}
                        allLabel={t('news.allCategories')}
                        emptyMessage={t('content.emptyNews')}
                        layout="rows"
                        getRoute={newsRoute}
                    />
                </ProgramSection>
            </div>
        </EditorialPage>
    );
}
