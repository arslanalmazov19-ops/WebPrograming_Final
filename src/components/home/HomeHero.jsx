import { Link } from 'react-router-dom';
import { homeContent } from '../../data/home';

const headline = ['Программируй.', 'Создавай.', 'Меняй будущее.'];

export default function HomeHero() {
    return (
        <section className="home-hero home-shell" aria-labelledby="home-title">
            {homeContent.heroPhoto ? (
                <img
                    className="home-hero-photo"
                    src={homeContent.heroPhoto}
                    alt=""
                    fetchPriority="high"
                />
            ) : null}
            <div className="home-hero-copy">
                <p className="home-hero-program" lang="en" translate="no">Software Engineering</p>
                <h1 id="home-title">
                    {headline.map((line, index) => (
                        <span key={line}>{index === 0 ? '' : ' '}{line}</span>
                    ))}
                </h1>
                <p className="home-hero-description">
                    Изучай программирование и создавай проекты в <span lang="en" translate="no">Engineering College</span>.
                </p>
                <div className="home-actions">
                    <Link className="home-button" to="/contacts">Узнать о поступлении</Link>
                    <Link className="home-button home-button-outline" to="/curriculum">Учебный план</Link>
                    <Link className="home-button home-button-outline" to="/interactive">IT Challenge и SE Terminal</Link>
                </div>
            </div>
        </section>
    );
}
