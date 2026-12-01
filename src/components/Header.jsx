import { useEffect, useRef, useState } from 'react';
import {
    ArrowUpRight, BookOpen, BriefcaseBusiness, ChevronDown, CodeXml, FolderCode,
    GraduationCap, House, Mail, Newspaper, Terminal, UsersRound
} from 'lucide-react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import '../styles/header.css';

const groups = [
    {
        title: 'Обучение',
        links: [
            { path: '/about', name: 'О направлении', description: 'Преимущества и навыки', Icon: GraduationCap, primary: true },
            { path: '/curriculum', name: 'Учебный план', description: 'Дорожная карта трёх курсов', Icon: BookOpen, primary: true },
            { path: '/technologies', name: 'Технологии', description: 'Языки и инструменты', Icon: CodeXml },
            { path: '/teachers', name: 'Преподаватели', description: 'Команда направления', Icon: UsersRound }
        ]
    },
    {
        title: 'Практика и карьера',
        links: [
            { path: '/projects', name: 'Проекты', description: 'Работы и достижения студентов', Icon: FolderCode },
            { path: '/career', name: 'Карьера', description: 'Профессии и стажировки', Icon: BriefcaseBusiness },
            { path: '/interactive', name: 'Интерактив', description: 'Тест и терминал', Icon: Terminal, primary: true }
        ]
    },
    {
        title: 'Колледж',
        links: [
            { path: '/', name: 'Главная', description: 'Обзор направления', Icon: House },
            { path: '/news', name: 'Новости', description: 'События и объявления', Icon: Newspaper },
            { path: '/contacts', name: 'Контакты', description: 'Адрес, карта и обратная связь', Icon: Mail, primary: true }
        ]
    }
];

const primaryLinks = groups.flatMap(group => group.links).filter(link => link.primary).map(({ path, name }) => (
    <NavLink key={path} to={path}>{name}</NavLink>
));

function MenuGroup({ group, onNavigate }) {
    return (
        <div className="nav-group">
            <p className="nav-group-title">{group.title}</p>
            <ul role="list">
                {group.links.map(({ path, name, description, Icon }) => (
                    <li key={path}>
                        <NavLink to={path} end={path === '/'} onClick={onNavigate}>
                            <span className="nav-group-icon"><Icon size={19} aria-hidden="true" /></span>
                            <span className="nav-group-copy">
                                <span>{name}</span>
                                <small>{description}</small>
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
                Меню <ChevronDown size={16} aria-hidden="true" />
            </button>
            <div className="nav-dropdown" id="header-links" inert={!menuOpen}>
                {groups.map(group => <MenuGroup key={group.title} group={group} onNavigate={closeMenu} />)}
            </div>
        </div>
    );
}

export default function Header() {
    const { key } = useLocation();

    return (
        <header className="header">
            <div className="header-container">
                <Link to="/" className="logo" lang="en" translate="no">
                    <span className="logo-mark">E|C</span>
                    <span>Engineering College</span>
                </Link>
                <nav className="nav" aria-label="Основная навигация">
                    <div className="nav-primary">{primaryLinks}</div>
                    <NavigationMenu key={key} />
                </nav>
            </div>
        </header>
    );
}
