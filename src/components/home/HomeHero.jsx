import { ArrowUpRight, CodeXml } from 'lucide-react';
import { Link } from 'react-router-dom';
import { homeContent } from '../../data/home';

const headline = ['Программируй.', 'Создавай.', 'Меняй будущее.'];

function CodeWindow() {
    return (
        <div className="home-editor" aria-hidden="true" translate="no">
            <div className="home-editor-bar">
                <span className="home-editor-dots"><i /><i /><i /></span>
                <span>main.js</span>
                <CodeXml size={17} />
            </div>
            <ol className="home-editor-lines">
                <li><span>const</span> steps = [</li>
                <li className="home-editor-indent">'Понять задачу',</li>
                <li className="home-editor-indent">'Написать код',</li>
                <li className="home-editor-indent">'Проверить результат'</li>
                <li>];</li>
                <li><span>for</span> (<span>const</span> step <span>of</span> steps) {'{'}</li>
                <li className="home-editor-indent"><code>console.log</code>(step);</li>
                <li>{'}'}</li>
            </ol>
        </div>
    );
}

export default function HomeHero() {
    return (
        <section className="home-hero home-shell" aria-labelledby="home-title">
            {homeContent.heroPhoto ? (
                <img className="home-hero-photo" src={homeContent.heroPhoto} alt="" fetchPriority="high" />
            ) : null}
            <div className="home-hero-copy">
                <p className="hero-identifier" lang="en" translate="no">Software Engineering</p>
                <h1 id="home-title">
                    {headline.map((line, index) => (
                        <span key={line}>{index === 0 ? '' : ' '}{line}</span>
                    ))}
                </h1>
                <p className="home-hero-description">
                    Изучай программирование и создавай проекты в <span lang="en" translate="no">Engineering College</span>.
                </p>
                <div className="home-actions">
                    <Link className="home-button" to="/contacts">Узнать о поступлении <ArrowUpRight size={17} aria-hidden="true" /></Link>
                    <Link className="home-button home-button-outline" to="/curriculum">Учебный план</Link>
                </div>
                <Link className="hero-interactive-link" to="/interactive">IT Challenge и SE Terminal</Link>
            </div>
            <CodeWindow />
        </section>
    );
}
