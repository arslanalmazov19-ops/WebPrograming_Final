import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function HomeSection({ id, title, link, tone, children }) {
    return (
        <section className={tone === 'dark' ? 'home-shell home-section home-section-dark home-reveal' : 'home-shell home-section home-reveal'} aria-labelledby={id + '-title'}>
            <div className="home-section-heading">
                <h2 id={id + '-title'}>{title}</h2>
                {link ? (
                    <Link className="home-section-link" to={link.to}>
                        {link.label} <ArrowUpRight size={18} aria-hidden="true" />
                    </Link>
                ) : null}
            </div>
            {children}
        </section>
    );
}
