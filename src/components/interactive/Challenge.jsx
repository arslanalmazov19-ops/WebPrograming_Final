import { useEffect, useRef, useState } from 'react';

function QuestionOptions({ question, selected, onSelect }) {
    return (
        <fieldset className="challenge-options" aria-labelledby="challenge-question">
            <legend className="interactive-sr">Варианты ответа</legend>
            {question.options.map((option, index) => (
                <label className="challenge-option" key={option}>
                    <input
                        type="radio"
                        name={question.id}
                        checked={selected === index}
                        onChange={() => onSelect(index)}
                    />
                    <span>{option}</span>
                </label>
            ))}
        </fieldset>
    );
}

function ChallengeResult({ questions, answers, headingRef, onRestart }) {
    const score = answers.filter((answer, i) => answer === questions[i].correctIndex).length;
    return (
        <div className="challenge-result">
            <h3 ref={headingRef} tabIndex={-1}>Результат: {score} из {questions.length}</h3>
            <details>
                <summary>Разбор ответов</summary>
                <ol>
                    {questions.map(({ id, prompt, options, correctIndex, explanation }, i) => (
                        <li key={id}>
                            <strong>{prompt}</strong>
                            <p>Твой ответ: {options[answers[i]]}. Правильный ответ: {options[correctIndex]}.</p>
                            <p>{explanation}</p>
                        </li>
                    ))}
                </ol>
            </details>
            <button className="interactive-button" type="button" onClick={onRestart}>Пройти заново</button>
        </div>
    );
}

export default function Challenge({ questions }) {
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
    }

    function restart() {
        shouldFocus.current = true;
        setAnswers([]);
        setSelected(null);
    }

    return (
        <section className="challenge-panel" id="it-challenge" aria-labelledby="challenge-title" tabIndex={-1}>
            <h2 id="challenge-title" lang="en" translate="no">IT Challenge</h2>
            <div className="challenge-progress">
                <p>{question ? 'Вопрос ' + (index + 1) + ' из ' + questions.length : 'Тест завершён'}</p>
                <span>{index} / {questions.length}</span>
                <progress max={questions.length} value={index} aria-label="Вопросов с ответом" />
            </div>
            {question ? (
                <form onSubmit={handleSubmit}>
                    <div className="challenge-question">
                        <p className="challenge-topic">{question.topic}</p>
                        <h3 id="challenge-question" ref={headingRef} tabIndex={-1}>{question.prompt}</h3>
                        {question.code ? <pre className="challenge-code"><code>{question.code}</code></pre> : null}
                    </div>
                    <QuestionOptions key={question.id} question={question} selected={selected} onSelect={setSelected} />
                    <button className="interactive-button" disabled={selected === null} type="submit">
                        {index === questions.length - 1 ? 'Завершить тест' : 'Следующий вопрос'}
                    </button>
                </form>
            ) : (
                <ChallengeResult questions={questions} answers={answers} headingRef={headingRef} onRestart={restart} />
            )}
        </section>
    );
}
