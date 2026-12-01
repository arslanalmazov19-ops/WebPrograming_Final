import { useTranslation } from 'react-i18next';
import ProgramPage from '../components/program/ProgramPage';
import Challenge from '../components/interactive/Challenge';
import Terminal from '../components/interactive/Terminal';
import { challengeQuestions } from '../data/itChallenge';
import '../styles/interactive.css';

export default function Interactive() {
    const { t } = useTranslation();
    return (
        <ProgramPage variant="interactive"
            title={t('nav.interactive')}
            description={t('interactive.description')}
        >
            <nav className="interactive-jump" aria-label={t('interactive.onPage')}>
                <a href="#it-challenge" lang="en" translate="no">IT Challenge</a>
                <a href="#se-terminal" lang="en" translate="no">SE Terminal</a>
            </nav>
            <div className="interactive-grid">
                <Challenge questions={challengeQuestions} />
                <Terminal />
            </div>
        </ProgramPage>
    );
}
