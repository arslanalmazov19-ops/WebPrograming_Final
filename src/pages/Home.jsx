import { BookOpen, Braces, Database, GitBranch, LayoutTemplate, Server, Workflow } from 'lucide-react';
import Admissions from '../components/home/Admissions';
import FeatureList from '../components/home/FeatureList';
import HomeHero from '../components/home/HomeHero';
import PreviewSection from '../components/home/PreviewSection';
import HomeSection from '../components/home/HomeSection';
import { achievements } from '../data/achievements';
import { news } from '../data/news';
import { projects } from '../data/projects';
import '../styles/home.css';

const benefits = [
    { title: 'От идеи к проекту', description: 'Превращай задачу в работающий продукт, который можно показать и обсудить.', Icon: Workflow },
    { title: 'От интерфейса до сервера', description: 'Разберись, как пользовательский экран, сервер и данные работают вместе.', Icon: Braces },
    { title: 'Инженерный подход', description: 'Учись объяснять свои решения, проверять код и улучшать результат.', Icon: BookOpen }
];

const technologies = [
    { title: 'Фронтенд', description: 'Интерфейсы и взаимодействие с пользователем.', Icon: LayoutTemplate },
    { title: 'Бэкенд', description: 'Серверная логика и API.', Icon: Server },
    { title: 'Базы данных', description: 'Хранение, связи и запросы.', Icon: Database },
    { title: 'Контроль версий', description: 'История изменений и совместная работа над кодом.', Icon: GitBranch }
];

function Home() {
    return (
        <div className="home">
            <HomeHero />

            <HomeSection id="benefits" title="Что даёт направление" link={{ to: '/about', label: 'О направлении' }}>
                <FeatureList items={benefits} />
            </HomeSection>

            <HomeSection id="technologies" tone="dark" title="Технологии разработки" link={{ to: '/technologies', label: 'Смотреть технологии' }}>
                <FeatureList items={technologies} compact />
            </HomeSection>

            <div className="home-shell home-showcase">
                <PreviewSection
                    id="projects" kind="project"
                    title="Проекты студентов"
                    entries={projects}
                    emptyMessage="Проекты пока не опубликованы."
                    link={{ to: '/projects', label: 'Смотреть проекты' }}
                />

                <PreviewSection
                    id="achievements" kind="achievement"
                    title="Достижения студентов"
                    entries={achievements}
                    emptyMessage="Достижения пока не опубликованы."
                />

                <PreviewSection
                    id="news" kind="news"
                    title="Новости направления"
                    entries={news}
                    emptyMessage="Новости пока не опубликованы."
                    link={{ to: '/news', label: 'Все новости' }}
                />
            </div>

            <Admissions />
        </div>
    );
}

export default Home;
