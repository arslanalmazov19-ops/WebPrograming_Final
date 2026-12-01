import { useEffect, useRef, useState } from 'react';

function QuestionOptions({ question, selected, submitted, onSelect }) {
    return (
        <fieldset className="challenge-options">
            <legend className="interactive-sr">Варианты ответа</legend>
            {question.options.map((option, index) => (
                <label className="challenge-option" key={option}>
                    <input
                        type="radio"
                        name={question.id}
                        checked={selected === index}
                        disabled={submitted}
                        onChange={() => onSelect(index)}
                    />
                    <span>{option}</span>
                </label>
            ))}
        </fieldset>
    );
}

export default function Challenge({ questions }) {
    const [index, setIndex] = useState(0);
    const [selected, setSelected] = useState(null);
    const [answers, setAnswers] = useState([]);
    const headingRef = useRef(null);
    const shouldFocus = useRef(false);

    const question = questions[index];
    const submitted = answers.length > index;
    const score = answers.filter((answer, i) => answer === questions[i].correctIndex).length;

    useEffect(() => {
        if (shouldFocus.current) {
            headingRef.current?.focus();
            shouldFocus.current = false;
        }
    }, [index]);

    function handleSubmit(event) {
        event.preventDefault();
        if (submitted) {
            shouldFocus.current = true;
            setSelected(null);
            setIndex(index + 1);
        } else if (selected !== null) {
            setAnswers([...answers, selected]);
        }
    }

    function restart() {
        shouldFocus.current = true;
        setAnswers([]);
        setSelected(null);
        setIndex(0);
    }

    return (
        <section className="challenge-panel" id="it-challenge" aria-labelledby="challenge-title" tabIndex={-1}>
            <h2 id="challenge-title" lang="en" translate="no">IT Challenge</h2>
            <div className="challenge-progress">
                <p>{question ? 'Вопрос ' + (index + 1) + ' из ' + questions.length : 'Тест завершён'}</p>
                <span>{answers.length} / {questions.length}</span>
                <progress max={questions.length} value={answers.length} aria-label="Вопросов с ответом" />
            </div>
            {question ? (
                <form onSubmit={handleSubmit}>
                    <div className="challenge-question">
                        <p className="challenge-topic">{question.topic}</p>
                        <h3 id="challenge-question" ref={headingRef} tabIndex={-1}>{question.prompt}</h3>
                        {question.code ? <pre className="challenge-code"><code>{question.code}</code></pre> : null}
                    </div>
                    <QuestionOptions
                        key={question.id}
                        question={question}
                        selected={selected}
                        submitted={submitted}
                        onSelect={setSelected}
                    />
                    <div className="challenge-feedback" role="status">
                        {submitted ? (
                            <p>
                                <strong>{answers[index] === question.correctIndex ? 'Верно.' : 'Неверно.'}</strong>{' '}
                                Правильный ответ: <strong>{question.options[question.correctIndex]}</strong>.{' '}
                                {question.explanation}
                            </p>
                        ) : null}
                    </div>
                    <button className="interactive-button" disabled={selected === null} type="submit">
                        {submitted
                            ? (index === questions.length - 1 ? 'Посмотреть результат' : 'Следующий вопрос')
                            : 'Проверить ответ'}
                    </button>
                </form>
            ) : (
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
                    <button className="interactive-button" type="button" onClick={restart}>Пройти заново</button>
                </div>
            )}
        </section>
    );
}
