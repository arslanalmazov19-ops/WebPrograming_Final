import ProgramPage from '../components/program/ProgramPage';
import Challenge from '../components/interactive/Challenge';
import Terminal from '../components/interactive/Terminal';
import { challengeQuestions } from '../data/itChallenge';
import '../styles/interactive.css';

export default function Interactive() {
    return (
        <ProgramPage variant="interactive"
            title="Интерактив"
            description="Проверь основы программирования в тесте из восьми вопросов и посмотри, как выглядят небольшие программы на Java, Python и JavaScript."
        >
            <nav className="interactive-jump" aria-label="На этой странице">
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
