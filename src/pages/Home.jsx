import { useTranslation } from 'react-i18next';
import { BookOpen, Braces, Database, GitBranch, LayoutTemplate, Server, Workflow } from 'lucide-react';
import Admissions from '../components/home/Admissions';
import FeatureList from '../components/home/FeatureList';
import HomeHero from '../components/home/HomeHero';
import PreviewSection from '../components/home/PreviewSection';
import HomeSection from '../components/home/HomeSection';
import PhotoFeature from '../components/content/PhotoFeature';
import { homeContent } from '../data/home';
import { achievements } from '../data/achievements';
import { news } from '../data/news';
import { projects } from '../data/projects';
import '../styles/home.css';

const benefits = [
    { title: 'home.features.idea.title', description: 'home.features.idea.description', Icon: Workflow },
    { title: 'home.features.stack.title', description: 'home.features.stack.description', Icon: Braces },
    { title: 'home.features.engineering.title', description: 'home.features.engineering.description', Icon: BookOpen }
];

const technologies = [
    { title: 'home.features.frontend.title', description: 'home.features.frontend.description', Icon: LayoutTemplate, to: '/technologies#tech-react' },
    { title: 'home.features.backend.title', description: 'home.features.backend.description', Icon: Server, to: '/technologies#tech-node' },
    { title: 'home.features.database.title', description: 'home.features.database.description', Icon: Database, to: '/technologies#tech-sql' },
    { title: 'home.features.git.title', description: 'home.features.git.description', Icon: GitBranch, to: '/technologies#tech-git' }
];

function Home() {
    const { t } = useTranslation();
    return (
        <div className="home">
            <HomeHero />

            <HomeSection id="college-life" title={t('content.photos.homeTitle')}>
                <div className="home-photo-features">
                    <PhotoFeature image={homeContent.collegePhoto} kind="college" label="content.photos.college" />
                    <PhotoFeature image={homeContent.studentPhoto} kind="student-life" label="content.photos.students" />
                </div>
            </HomeSection>

            <HomeSection id="benefits" title={t('home.benefits')} link={{ to: '/about', label: t('nav.about') }}>
                <FeatureList items={benefits} />
            </HomeSection>

            <HomeSection id="technologies" tone="dark" title={t('home.technologies')} link={{ to: '/technologies', label: t('home.viewTechnologies') }}>
                <FeatureList items={technologies} compact />
            </HomeSection>

            <div className="home-shell home-showcase">
                <PreviewSection
                    id="projects" kind="project"
                    title={t('projects.title')}
                    entries={projects}
                    emptyMessage={t('content.emptyProjects')}
                    link={{ to: '/projects', label: t('home.viewProjects') }}
                />

                <PreviewSection
                    id="achievements" kind="achievement"
                    title={t('home.achievements')}
                    entries={achievements}
                    emptyMessage={t('content.emptyAchievements')}
                    link={{ to: '/projects#project-achievements', label: t('home.viewAchievements') }}
                    getLink={id => '/projects#achievement-' + id}
                />

                <PreviewSection
                    id="news" kind="news"
                    title={t('home.news')}
                    entries={news}
                    emptyMessage={t('content.emptyNews')}
                    link={{ to: '/news', label: t('home.allNews') }}
                />
            </div>

            <Admissions />
        </div>
    );
}

export default Home;
