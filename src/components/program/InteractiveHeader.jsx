import { useId, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useSearchParams } from 'react-router-dom';
import {
    ArrowDown, ArrowRight, Braces, Check, ChevronDown, ChevronLeft, ChevronRight, CodeXml,
    GitBranch, Lightbulb, ListFilter, Mail, MapPin, Newspaper, PackageCheck, Phone, Terminal
} from 'lucide-react';
import { careerRoles } from '../../data/career';
import { contacts } from '../../data/contacts';
import { curriculum } from '../../data/curriculum';
import { localizeEntry } from '../../data/localizeEntry';
import { projectCategories } from '../../data/projects';
import { teachers } from '../../data/teachers';
import { technologyGroups } from '../../data/technologies';
import SiteLink from '../SiteLink';
import { ContentDate, ContentImage } from '../content/ContentLists';
import { PlaceholderArtwork } from '../content/ContentPlaceholder';
import { latestNews, newsRoute } from '../content/newsEntries';

const workflowStages = [
    { key: 'idea', Icon: Lightbulb },
    { key: 'code', Icon: CodeXml },
    { key: 'product', Icon: PackageCheck }
];
const networkGroups = technologyGroups.map(group => ({
    ...group,
    items: group.items.map(item => ({ ...item, anchor: 'tech-' + item.description.split('.').at(-1) }))
}));
const projectFilters = [{ id: '', label: 'projects.all' }, ...projectCategories];
const featuredNews = latestNews.slice(0, 3);

function HeaderJump({ to, children, ...props }) {
    function jump(event) {
        if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        const target = document.getElementById(to);
        if (!target) return;

        event.preventDefault();
        if (target.tabIndex < 0 && !target.hasAttribute('tabindex')) target.tabIndex = -1;
        target.focus({ preventScroll: true });
        target.scrollIntoView({
            block: 'start',
            behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
        });
    }

    return <a href={'#' + to} onClick={jump} {...props}>{children}</a>;
}

function Workflow() {
    const { t } = useTranslation();
    const [active, setActive] = useState(workflowStages[0].key);
    const panelId = useId();

    return (
        <div className="intro-workflow">
            <div className="intro-workflow-steps" role="group" aria-label={t('introWidgets.workflow')}>
                {workflowStages.map(({ key, Icon }) => (
                    <button key={key} type="button" aria-pressed={active === key} aria-controls={panelId} onClick={() => setActive(key)}>
                        <Icon aria-hidden="true" size={19} />
                        {t('introWidgets.' + key + '.label')}
                    </button>
                ))}
            </div>
            <div id={panelId} className="intro-workflow-panel" aria-live="polite">
                <p key={active}>{t('introWidgets.' + active + '.detail')}</p>
            </div>
        </div>
    );
}

function CurriculumSteps() {
    const { t } = useTranslation();
    const [params, setParams] = useSearchParams();
    const activeYear = curriculum.find(stage => stage.year === params.get('year'))?.year ?? curriculum[0].year;

    function selectYear(year) {
        if (year === activeYear) return;
        const next = new URLSearchParams(params);
        next.set('year', year);
        setParams(next, { preventScrollReset: true });
    }

    return (
        <ol className="intro-road" aria-label={t('curriculum.yearLabel')} role="list">
            {curriculum.map(({ year, title }) => (
                <li key={year}>
                    <button type="button" aria-pressed={year === activeYear} onClick={() => selectYear(year)}>
                        <span>{t('curriculum.year', { year })}</span>
                        <strong>{t(title)}</strong>
                    </button>
                </li>
            ))}
        </ol>
    );
}

function InteractiveShortcuts() {
    const { t } = useTranslation();

    return (
        <nav className="intro-activities" aria-label={t('interactive.onPage')}>
            <HeaderJump to="se-terminal" className="intro-terminal-link">
                <span className="intro-mini-screen" aria-hidden="true"><Terminal size={22} /><code>help<span /></code></span>
                <strong lang="en" translate="no">SE Terminal</strong><ArrowDown aria-hidden="true" size={15} />
            </HeaderJump>
            <HeaderJump to="it-challenge" className="intro-challenge-link">
                <span className="intro-mini-quiz" aria-hidden="true"><Braces size={22} /><i /><i /></span>
                <strong lang="en" translate="no">IT Challenge</strong><ArrowDown aria-hidden="true" size={15} />
            </HeaderJump>
        </nav>
    );
}

function TechnologyNetwork() {
    const { t } = useTranslation();

    return (
        <div className="intro-network">
            <svg className="intro-wires" viewBox="0 0 240 176" preserveAspectRatio="none" aria-hidden="true">
                <path d="M80 22H103L120 43 137 22H160 M80 66H104L120 43 136 66H160 M80 110H104L120 88 136 110H160 M80 154H101L120 132 139 154H160 M120 43V132 M80 66H93L148 110H160 M80 110H92L146 66H160" />
                <path className="intro-wire-pulse" d="M80 22H103L120 43V88L136 110H160 M80 154H101L120 132V88L136 66H160" />
                <circle cx="120" cy="43" r="3" /><circle cx="120" cy="88" r="3" /><circle cx="120" cy="132" r="3" />
            </svg>
            {networkGroups.map(({ id, title: label, items }) => (
                <ul key={id} aria-label={t(label)} role="list">
                    {items.map(({ title, anchor, Icon }) => (
                        <li key={anchor}><HeaderJump to={anchor} lang="en" translate="no"><Icon aria-hidden="true" size={16} />{title}</HeaderJump></li>
                    ))}
                </ul>
            ))}
        </div>
    );
}

function CareerTree() {
    const { t } = useTranslation();
    const group = useId();

    return (
        <div className="intro-tree">
            <GitBranch className="intro-tree-root" size={20} aria-hidden="true" />
            <div className="intro-tree-branches">
                {careerRoles.map(({ title, description, skills }) => (
                    <details key={title} name={group}>
                        <summary>{t(title)}<ChevronDown aria-hidden="true" size={16} /></summary>
                        <p>{t(description)}</p>
                        <p className="intro-role-skills">{t(skills)}</p>
                    </details>
                ))}
            </div>
        </div>
    );
}

function TeacherGallery() {
    const { t, i18n } = useTranslation();
    const [index, setIndex] = useState(0);
    const profile = teachers.length ? localizeEntry(teachers[index], i18n.resolvedLanguage) : null;

    return (
        <div className="intro-gallery">
            <div className="intro-gallery-profile" aria-live="polite">
                <div className="intro-portrait">
                    {profile?.image ? <ContentImage image={profile.image} /> : <PlaceholderArtwork kind="teacher" />}
                </div>
                <div className="intro-gallery-copy">
                    {profile ? (
                        <>
                            <strong>{profile.name}</strong>
                            {profile.subjects?.length ? <p>{profile.subjects.join(', ')}</p> : null}
                        </>
                    ) : <p>{t('content.emptyTeachers')}</p>}
                </div>
            </div>
            {teachers.length > 1 ? (
                <div className="intro-gallery-controls">
                    <button type="button" aria-label={t('introWidgets.previousProfile')}
                        onClick={() => setIndex(current => (current - 1 + teachers.length) % teachers.length)}>
                        <ChevronLeft aria-hidden="true" size={18} />
                    </button>
                    <span>{index + 1} / {teachers.length}</span>
                    <button type="button" aria-label={t('introWidgets.nextProfile')}
                        onClick={() => setIndex(current => (current + 1) % teachers.length)}>
                        <ChevronRight aria-hidden="true" size={18} />
                    </button>
                </div>
            ) : null}
        </div>
    );
}

function ProjectFilters() {
    const { t } = useTranslation();
    const [params, setParams] = useSearchParams();
    const selected = projectCategories.find(({ id }) => id === params.get('category'))?.id ?? '';

    function selectCategory(category) {
        if (category === selected) return;
        const next = new URLSearchParams(params);
        if (category) next.set('category', category);
        else next.delete('category');
        setParams(next, { preventScrollReset: true });
    }

    return (
        <div className="intro-filters" role="group" aria-label={t('content.category')}>
            <div className="intro-filter-label"><ListFilter aria-hidden="true" size={16} />{t('content.category')}</div>
            {projectFilters.map(({ id, label }) => (
                <button type="button" key={id} aria-pressed={selected === id} onClick={() => selectCategory(id)}>
                    {selected === id ? <Check aria-hidden="true" size={15} /> : null}
                    {t(label)}
                </button>
            ))}
        </div>
    );
}

function NewsFeed() {
    const { t, i18n } = useTranslation();

    return featuredNews.length ? (
        <ul className="intro-news-feed" role="list" aria-label={t('news.all')}>
            {featuredNews.map(entry => {
                const { id, title, date } = localizeEntry(entry, i18n.resolvedLanguage);
                return (
                    <li key={id}>
                        <SiteLink to={newsRoute(id)}>
                            <ContentDate date={date} />
                            <strong>{title}</strong>
                            <ArrowRight size={17} aria-hidden="true" />
                        </SiteLink>
                    </li>
                );
            })}
        </ul>
    ) : (
        <div className="intro-news-empty">
            <Newspaper aria-hidden="true" size={27} />
            <p>{t('content.emptyNews')}</p>
        </div>
    );
}

function ContactActions() {
    const { t } = useTranslation();

    return (
        <div className="intro-contact-actions">
            <HeaderJump to="contact-map"><MapPin aria-hidden="true" size={17} />{t('contacts.addressMap')}<ArrowDown aria-hidden="true" size={15} /></HeaderJump>
            <a href={'tel:' + contacts.phone.value} aria-label={t('introWidgets.call', { phone: contacts.phone.label })}>
                <Phone aria-hidden="true" size={17} />{contacts.phone.label}<ArrowRight aria-hidden="true" size={15} />
            </a>
            <a href={'mailto:' + contacts.email} aria-label={t('introWidgets.email', { email: contacts.email })}>
                <Mail aria-hidden="true" size={17} />{contacts.email}<ArrowRight aria-hidden="true" size={15} />
            </a>
        </div>
    );
}

const widgets = {
    about: Workflow,
    curriculum: CurriculumSteps,
    interactive: InteractiveShortcuts,
    technologies: TechnologyNetwork,
    career: CareerTree,
    teachers: TeacherGallery,
    projects: ProjectFilters,
    news: NewsFeed,
    contacts: ContactActions
};

export default function InteractiveHeader({ variant }) {
    const Widget = widgets[variant];
    return Widget ? <div className="intro-widget"><Widget /></div> : null;
}
