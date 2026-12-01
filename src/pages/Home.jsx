import { useEffect, useRef } from 'react';
import { ArrowUpRight, Camera, Code, FolderOpen, GraduationCap } from 'lucide-react';
import { Link } from 'react-router-dom';
import '../styles/home.css';

const sections = [
    { to: '/curriculum', label: 'Учебный план', Icon: GraduationCap },
    { to: '/technologies', label: 'Технологии', Icon: Code },
    { to: '/projects', label: 'Проекты студентов', Icon: FolderOpen }
];

function Home() {
    const homeRef = useRef(null);

    useEffect(() => {
        if (!('IntersectionObserver' in window)) return;

        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            });
        }, { threshold: 0.12 });

        homeRef.current.querySelectorAll('.home-reveal').forEach(element => observer.observe(element));
        return () => observer.disconnect();
    }, []);

    return (
        <div className="home" ref={homeRef}>
            <section className="hero" aria-labelledby="home-title">
                <div className="hero-content">
                    <p className="hero-college" lang="en" translate="no">Engineering College</p>
                    <h1 id="home-title" lang="en" translate="no">Software Engineering</h1>
                    <p className="hero-description">
                        Изучай программирование, создавай проекты
                        и развивай технологии будущего.
                    </p>
                    <div className="hero-buttons">
                        <Link to="/contacts" className="btn">Поступить</Link>
                        <Link to="/curriculum" className="btn-outline">Учебный план</Link>
                    </div>
                </div>
                <div className="hero-photo home-reveal">
                    <div className="hero-photo-placeholder">
                        <Camera size={30} strokeWidth={1.5} aria-hidden="true" />
                        <span>Место для фотографии студентов</span>
                    </div>
                </div>
            </section>

            <section className="home-sections" aria-labelledby="home-sections-title">
                <h2 id="home-sections-title" className="home-reveal">Изучите направление</h2>
                <ul className="home-sections-list">
                    {sections.map(({ to, label, Icon }) => (
                        <li key={to} className="home-reveal">
                            <Link to={to} className="home-card">
                                <Icon size={26} strokeWidth={1.6} aria-hidden="true" />
                                <span>{label}</span>
                                <ArrowUpRight className="home-card-arrow" size={18} aria-hidden="true" />
                            </Link>
                        </li>
                    ))}
                </ul>
            </section>
        </div>
    );
}

export default Home;
