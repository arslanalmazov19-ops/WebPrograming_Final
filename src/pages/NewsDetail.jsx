import { useParams } from 'react-router-dom';
import EditorialPage from '../components/content/EditorialPage';
import { ContentDate, ContentImage } from '../components/content/ContentLists';
import { ProgramLink } from '../components/program/ProgramPage';
import { news, newsCategories } from '../data/news';
import NotFound from './NotFound';

export default function NewsDetail() {
    const { id } = useParams();
    const article = news.find(entry => entry.id === id);
    if (!article) return <NotFound />;

    const category = newsCategories.find(item => item.id === article.category)?.label;

    return (
        <EditorialPage title={article.title} description={article.summary}>
            <article className="news-article">
                <div className="entry-meta">
                    {category ? <span>{category}</span> : null}
                    <ContentDate date={article.date} />
                </div>
                {article.image ? <ContentImage image={article.image} className="news-cover" /> : null}
                {article.paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
                <ProgramLink to="/news">К списку новостей</ProgramLink>
            </article>
        </EditorialPage>
    );
}
