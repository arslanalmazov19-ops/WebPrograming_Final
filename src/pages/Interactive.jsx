import { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import ProgramPage from '../components/program/ProgramPage';
import Challenge from '../components/interactive/Challenge';
import Terminal from '../components/interactive/Terminal';
import EmiSlot from '../components/emi/EmiSlot';
import { challengeQuestions } from '../data/itChallenge';
import '../styles/interactive.css';

export default function Interactive() {
    const { t } = useTranslation();
    const emi = useRef(null);
    const [destination, setDestination] = useState('terminal');
    const [quizActive, setQuizActive] = useState(false);

    function cue(panel, event, options) {
        setDestination(panel);
        if (event === 'quizStart') setQuizActive(true);
        if (event === 'result') setQuizActive(false);
        emi.current?.reactTo(event, { ...options, panel });
    }

    function observePanel(event) {
        const panel = event.target.closest('#se-terminal, #it-challenge');
        if (!panel) return;
        if (event.type === 'focus' && (
            event.target.matches('h3') || (event.relatedTarget instanceof Node && panel.contains(event.relatedTarget))
        )) return;
        if (panel.id === 'se-terminal') cue('terminal', 'observe');
        else cue('challenge', 'quiz');
    }

    return (
        <ProgramPage variant="interactive"
            title={t('nav.interactive')}
            description={t('interactive.description')}
        >
            <nav className="interactive-jump" aria-label={t('interactive.onPage')}>
                <a href="#it-challenge" lang="en" translate="no">IT Challenge</a>
                <a href="#se-terminal" lang="en" translate="no">SE Terminal</a>
            </nav>
            <div className="interactive-grid emi-interactive-grid" onFocusCapture={observePanel} onPointerDownCapture={observePanel}>
                <Challenge questions={challengeQuestions} onReaction={(event, options) => cue('challenge', event, options)} />
                <Terminal
                    onReaction={event => cue('terminal', event)}
                    onDraftChange={value => cue('terminal', value.trim() ? 'typing' : 'draftCleared')}
                />
                <EmiSlot ref={emi} destination={destination} quizActive={quizActive} />
            </div>
        </ProgramPage>
    );
}
