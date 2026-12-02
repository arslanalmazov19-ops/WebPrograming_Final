import { Trans, useTranslation } from 'react-i18next';
import { ArrowUpRight, CodeXml } from 'lucide-react';
import { Link } from 'react-router-dom';
import { homeContent } from '../../data/home';
import EmiSlot from '../emi/EmiSlot';

const headline = ['home.headlineCode', 'home.headlineBuild', 'home.headlineFuture'];

function CodeWindow() {
    const { t } = useTranslation();
    return (
        <div className="home-editor" aria-hidden="true" translate="no">
            <div className="home-editor-bar">
                <span className="home-editor-dots"><i /><i /><i /></span>
                <span>main.js</span>
                <CodeXml size={17} />
            </div>
            <ol className="home-editor-lines">
                <li><span>const</span> steps = [</li>
                <li className="home-editor-indent">'{t('home.editorUnderstand')}',</li>
                <li className="home-editor-indent">'{t('home.editorCode')}',</li>
                <li className="home-editor-indent">'{t('home.editorCheck')}'</li>
                <li>];</li>
                <li><span>for</span> (<span>const</span> step <span>of</span> steps) {'{'}</li>
                <li className="home-editor-indent"><code>console.log</code>(step);</li>
                <li>{'}'}</li>
            </ol>
        </div>
    );
}

export default function HomeHero() {
    const { t } = useTranslation();
    return (
        <section className="home-hero home-shell" aria-labelledby="home-title">
            {homeContent.heroPhoto ? (
                <img className="home-hero-photo" src={homeContent.heroPhoto} alt="" fetchPriority="high" />
            ) : null}
            <div className="home-hero-copy">
                <p className="hero-identifier" lang="en" translate="no">Software Engineering</p>
                <h1 id="home-title">
                    {headline.map((line, index) => (
                        <span key={line}>{index === 0 ? '' : ' '}{t(line)}</span>
                    ))}
                </h1>
                <p className="home-hero-description">
                    <Trans i18nKey="home.heroDescription" components={{ college: <span lang="en" translate="no" /> }} />
                </p>
                <div className="home-actions">
                    <Link className="home-button" to="/contacts">{t('home.admissions')} <ArrowUpRight size={17} aria-hidden="true" /></Link>
                    <Link className="home-button home-button-outline" to="/curriculum">{t('nav.curriculum')}</Link>
                </div>
                <Link className="hero-interactive-link" to="/interactive">{t('home.interactive')}</Link>
            </div>
            <CodeWindow />
            <EmiSlot destination="home" />
        </section>
    );
}
