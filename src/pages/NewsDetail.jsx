import { useTranslation } from 'react-i18next';
import { localizeEntry } from '../data/localizeEntry';
import { useParams } from 'react-router-dom';
import EditorialPage from '../components/content/EditorialPage';
import { ContentDate } from '../components/content/ContentLists';
import NewsImage from '../components/content/NewsImage';
import { ProgramLink } from '../components/program/ProgramPage';
import { news, newsCategories } from '../data/news';
import NotFound from './NotFound';
import PhotoFeature from '../components/content/PhotoFeature';

export default function NewsDetail() {
    const { t, i18n } = useTranslation();
    const { id } = useParams();
    const entry = news.find(item => item.id === id);
    if (!entry) return <NotFound />;
    const article = localizeEntry(entry, i18n.resolvedLanguage);

    const category = newsCategories.find(item => item.id === article.category)?.label;

    return (
        <EditorialPage title={article.title} description={article.summary}>
            <article className="news-article">
                <div className="entry-meta">
                    {category ? <span>{t(category)}</span> : null}
                    <ContentDate date={article.date} />
                </div>
                {article.image ? <NewsImage id={id} image={article.image} title={article.title} cover /> : (
                    <PhotoFeature kind="news" label="content.newsImage" />
                )}
                {article.paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
                <ProgramLink to="/news">{t('news.back')}</ProgramLink>
            </article>
        </EditorialPage>
    );
}
