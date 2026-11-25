import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';

const links = [
    { path: '/', name: 'Главная' },
    { path: '/about', name: 'О направлении' },
    { path: '/curriculum', name: 'Учебный план' },
    { path: '/technologies', name: 'Технологии' },
    { path: '/teachers', name: 'Преподаватели' },
    { path: '/career', name: 'Карьера' },
    { path: '/projects', name: 'Проекты' },
    { path: '/news', name: 'Новости' },
    { path: '/contacts', name: 'Контакты' }
];

function Header() {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <header className="header">
            <div className="header-container">
                <Link to="/" className="logo">
                    E|C
                    <span>Engineering College</span>
                </Link>

                <button
                    className="menu-toggle"
                    aria-label="Меню"
                    aria-expanded={menuOpen}
                    onClick={() => setMenuOpen(!menuOpen)}
                >
                    {menuOpen ? '✕' : '☰'}
                </button>

                <nav className={menuOpen ? 'nav open' : 'nav'}>
                    {links.map(link => (
                        <NavLink
                            key={link.path}
                            to={link.path}
                            end={link.path === '/'}
                            onClick={() => setMenuOpen(false)}
                        >
                            {link.name}
                        </NavLink>
                    ))}
                </nav>
            </div>
        </header>
    );
}

export default Header;