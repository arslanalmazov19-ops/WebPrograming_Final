import { useEffect, useRef, useState } from 'react';
import {
    ArrowUpRight, BookOpen, BriefcaseBusiness, ChevronDown, CodeXml, FolderCode,
    GraduationCap, House, Mail, Newspaper, Terminal, UsersRound
} from 'lucide-react';
import { useLocation } from 'react-router-dom';
import Link, { SiteNavLink as NavLink } from './SiteLink';
import { useTranslation } from 'react-i18next';
import LanguageSwitcher from './LanguageSwitcher';
import EmiSettings from './emi/EmiSettings';
import '../styles/header.css';

const groups = [
    {
        title: 'nav.study',
        links: [
            { path: '/about', name: 'nav.about', description: 'nav.aboutDescription', Icon: GraduationCap, primary: true },
            { path: '/curriculum', name: 'nav.curriculum', description: 'nav.curriculumDescription', Icon: BookOpen, primary: true },
            { path: '/technologies', name: 'nav.technologies', description: 'nav.technologiesDescription', Icon: CodeXml },
            { path: '/teachers', name: 'nav.teachers', description: 'nav.teachersDescription', Icon: UsersRound }
        ]
    },
    {
        title: 'nav.practice',
        links: [
            { path: '/projects', name: 'nav.projects', description: 'nav.projectsDescription', Icon: FolderCode },
            { path: '/career', name: 'nav.career', description: 'nav.careerDescription', Icon: BriefcaseBusiness },
            { path: '/interactive', name: 'nav.interactive', description: 'nav.interactiveDescription', Icon: Terminal, primary: true }
        ]
    },
    {
        title: 'nav.college',
        links: [
            { path: '/', name: 'nav.home', description: 'nav.homeDescription', Icon: House },
            { path: '/news', name: 'nav.news', description: 'nav.newsDescription', Icon: Newspaper },
            { path: '/contacts', name: 'nav.contacts', description: 'nav.contactsDescription', Icon: Mail, primary: true }
        ]
    }
];

const primaryLinks = groups.flatMap(group => group.links).filter(link => link.primary);

function MenuGroup({ group, onNavigate }) {
    const { t } = useTranslation();
    return (
        <div className="nav-group">
            <p className="nav-group-title">{t(group.title)}</p>
            <ul role="list">
                {group.links.map(({ path, name, description, Icon }) => (
                    <li key={path}>
                        <NavLink to={path} end={path === '/'} onClick={onNavigate}>
                            <span className="nav-group-icon"><Icon size={19} aria-hidden="true" /></span>
                            <span className="nav-group-copy">
                                <span>{t(name)}</span>
                                <small>{t(description)}</small>
                            </span>
                            <ArrowUpRight size={14} className="nav-group-arrow" aria-hidden="true" />
                        </NavLink>
                    </li>
                ))}
            </ul>
        </div>
    );
}

function NavigationMenu() {
    const { t } = useTranslation();
    const [menuOpen, setMenuOpen] = useState(false);
    const menuRef = useRef(null);
    const toggleRef = useRef(null);

    useEffect(() => {
        if (!menuOpen) return;

        function handlePointerDown(event) {
            if (!menuRef.current?.contains(event.target)) setMenuOpen(false);
        }

        document.addEventListener('pointerdown', handlePointerDown);
        return () => document.removeEventListener('pointerdown', handlePointerDown);
    }, [menuOpen]);

    function closeMenu() {
        setMenuOpen(false);
    }

    function handleKeyDown(event) {
        if (menuOpen && event.key === 'Escape') {
            event.preventDefault();
            closeMenu();
            toggleRef.current?.focus();
        }
    }

    function handleBlur(event) {
        if (!event.currentTarget.contains(event.relatedTarget)) closeMenu();
    }

    return (
        <div className="nav-menu" ref={menuRef} onKeyDown={handleKeyDown} onBlur={handleBlur}>
            <button
                type="button"
                className="menu-toggle"
                ref={toggleRef}
                aria-controls="header-links"
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen(open => !open)}
            >
                {t('nav.menu')} <ChevronDown size={16} aria-hidden="true" />
            </button>
            <div className="nav-dropdown" id="header-links" inert={!menuOpen}>
                <LanguageSwitcher className="language-switcher-menu" />
                <EmiSettings />
                {groups.map(group => <MenuGroup key={group.title} group={group} onNavigate={closeMenu} />)}
            </div>
        </div>
    );
}

export default function Header() {
    const { t } = useTranslation();
    const { key } = useLocation();

    return (
        <header className="header">
            <div className="header-container">
                <Link to="/" className="logo" lang="en" translate="no">
                    <span className="logo-mark">E|C</span>
                    <span>Engineering College</span>
                </Link>
                <nav className="nav" aria-label={t('nav.label')}>
                    <div className="nav-primary">
                        {primaryLinks.map(({ path, name }) => <NavLink key={path} to={path}>{t(name)}</NavLink>)}
                    </div>
                    <LanguageSwitcher className="language-switcher-header" />
                    <NavigationMenu key={key} />
                </nav>
            </div>
        </header>
    );
}
