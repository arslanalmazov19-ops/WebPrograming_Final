import { useTranslation } from 'react-i18next';
import { ProgramSection } from '../components/program/ProgramPage';
import EditorialPage from '../components/content/EditorialPage';
import CategoryEntries from '../components/content/CategoryEntries';
import NewsImage from '../components/content/NewsImage';
import { newsCategories } from '../data/news';
import { latestNews, newsRoute } from '../components/content/newsEntries';

export default function News() {
    const { t } = useTranslation();
    return (
        <EditorialPage variant="news" title={t('nav.news')} description={t('news.description')}>
            <div className="editorial-reveal news-reveal">
                <ProgramSection id="news-list" title={t('news.all')}>
                    <CategoryEntries
                        entries={latestNews} kind="news"
                        categories={newsCategories}
                        allLabel={t('news.allCategories')}
                        emptyMessage={t('content.emptyNews')}
                        layout="rows"
                        getRoute={newsRoute}
                        renderImage={entry => <NewsImage {...entry} />}
                    />
                </ProgramSection>
            </div>
        </EditorialPage>
    );
}
