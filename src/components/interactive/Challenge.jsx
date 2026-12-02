import { useTranslation } from 'react-i18next';
import { useEffect, useRef, useState } from 'react';

function QuestionOptions({ question, selected, onSelect }) {
    const { t } = useTranslation();
    return (
        <fieldset className="challenge-options" aria-labelledby="challenge-question">
            <legend className="interactive-sr">{t('challenge.options')}</legend>
            {question.options.map((option, index) => (
                <label className="challenge-option" key={question.id + '-' + index}>
                    <input
                        type="radio"
                        name={question.id}
                        checked={selected === index}
                        onChange={() => onSelect(index)}
                    />
                    <span>{t(option, { defaultValue: option })}</span>
                </label>
            ))}
        </fieldset>
    );
}

function scoreAnswers(questions, answers) {
    return answers.filter((answer, i) => answer === questions[i].correctIndex).length;
}

function ChallengeResult({ questions, answers, headingRef, onRestart }) {
    const { t } = useTranslation();
    const score = scoreAnswers(questions, answers);
    return (
        <div className="challenge-result">
            <h3 ref={headingRef} tabIndex={-1}>{t('challenge.result', { score, total: questions.length })}</h3>
            <details>
                <summary>{t('challenge.review')}</summary>
                <ol>
                    {questions.map(({ id, prompt, options, correctIndex, explanation }, i) => (
                        <li key={id}>
                            <strong>{t(prompt)}</strong>
                            <p>{t('challenge.answer', {
                                selected: t(options[answers[i]], { defaultValue: options[answers[i]] }),
                                correct: t(options[correctIndex], { defaultValue: options[correctIndex] })
                            })}</p>
                            <p>{t(explanation)}</p>
                        </li>
                    ))}
                </ol>
            </details>
            <button className="interactive-button" type="button" onClick={onRestart}>{t('challenge.restart')}</button>
        </div>
    );
}

export default function Challenge({ questions, onReaction }) {
    const { t } = useTranslation();
    const [selected, setSelected] = useState(null);
    const [answers, setAnswers] = useState([]);
    const headingRef = useRef(null);
    const shouldFocus = useRef(false);
    const index = answers.length;
    const question = questions[index];

    useEffect(() => {
        if (shouldFocus.current) {
            headingRef.current?.focus();
            shouldFocus.current = false;
        }
    }, [index]);

    function handleSubmit(event) {
        event.preventDefault();
        if (selected === null) return;
        shouldFocus.current = true;
        setAnswers(current => [...current, selected]);
        setSelected(null);
        if (onReaction) {
            const total = questions.length;
            if (index + 1 === total) onReaction('result', { score: scoreAnswers(questions, [...answers, selected]), total });
            else onReaction('quiz');
        }
    }

    function restart() {
        shouldFocus.current = true;
        setAnswers([]);
        setSelected(null);
        onReaction?.('quiz');
    }

    return (
        <section className="challenge-panel" id="it-challenge" aria-labelledby="challenge-title" tabIndex={-1}>
            <h2 id="challenge-title" lang="en" translate="no">IT Challenge</h2>
            <div className="challenge-progress">
                <p>{question ? t('challenge.progress', { current: index + 1, total: questions.length }) : t('challenge.complete')}</p>
                <span>{index} / {questions.length}</span>
                <progress max={questions.length} value={index} aria-label={t('challenge.answered')} />
            </div>
            {question ? (
                <form onSubmit={handleSubmit}>
                    <div className="challenge-question">
                        <p className="challenge-topic">{t(question.topic, { defaultValue: question.topic })}</p>
                        <h3 id="challenge-question" ref={headingRef} tabIndex={-1}>{t(question.prompt)}</h3>
                        {question.code ? <pre className="challenge-code" translate="no"><code>{question.code}</code></pre> : null}
                    </div>
                    <QuestionOptions key={question.id} question={question} selected={selected} onSelect={option => {
                        setSelected(option);
                        onReaction?.(index === 0 && selected === null ? 'quizStart' : 'quiz');
                    }} />
                    <button className="interactive-button" disabled={selected === null} type="submit">
                        {index === questions.length - 1 ? t('challenge.finish') : t('challenge.next')}
                    </button>
                </form>
            ) : (
                <ChallengeResult questions={questions} answers={answers} headingRef={headingRef} onRestart={restart} />
            )}
        </section>
    );
}
