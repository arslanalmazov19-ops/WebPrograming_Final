import { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import '../styles/header.css';

const links = [
    { path: '/', name: 'Главная', primary: true },
    { path: '/about', name: 'О направлении', primary: true },
    { path: '/curriculum', name: 'Учебный план', primary: true },
    { path: '/technologies', name: 'Технологии' },
    { path: '/teachers', name: 'Преподаватели' },
    { path: '/career', name: 'Карьера' },
    { path: '/projects', name: 'Проекты' },
    { path: '/news', name: 'Новости' },
    { path: '/interactive', name: 'Интерактив', primary: true },
    { path: '/contacts', name: 'Контакты', primary: true }
];

function renderLink({ path, name, primary }, onClick) {
    return (
        <NavLink
            key={path}
            to={path}
            end={path === '/'}
            className={primary ? 'nav-primary-link' : undefined}
            onClick={onClick}
        >
            {name}
        </NavLink>
    );
}

const primaryLinks = links.filter(link => link.primary).map(link => renderLink(link));
const menuIcon = <ChevronDown size={16} aria-hidden="true" />;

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
                Меню {menuIcon}
            </button>
            <div className="nav-dropdown" id="header-links" inert={!menuOpen}>
                {links.map(link => renderLink(link, closeMenu))}
            </div>
        </div>
    );
}

function Header() {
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

export default Header;
