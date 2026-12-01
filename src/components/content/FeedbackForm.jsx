import { useState } from 'react';

const fields = [
    { name: 'name', label: 'Имя', min: 2, max: 100, autoComplete: 'name', error: 'Введи имя, минимум 2 символа.' },
    { name: 'email', label: 'Электронная почта', type: 'email', max: 254, autoComplete: 'email', error: 'Укажи корректный адрес электронной почты.' },
    { name: 'message', label: 'Сообщение', min: 10, max: 1000, error: 'Напиши сообщение, минимум 10 символов.' }
];

export default function FeedbackForm({ email }) {
    const [errors, setErrors] = useState({});
    const [draft, setDraft] = useState('');

    function prepareDraft(event) {
        event.preventDefault();
        const controls = event.currentTarget.elements;
        const values = {};
        const nextErrors = {};
        for (const field of fields) {
            const input = controls.namedItem(field.name);
            const value = input.value.trim();
            values[field.name] = value;
            if (!value || (field.min && value.length < field.min) || value.length > field.max || !input.validity.valid) {
                nextErrors[field.name] = field.error;
            }
        }
        setErrors(nextErrors);
        const firstError = Object.keys(nextErrors)[0];
        if (firstError) {
            setDraft('');
            controls.namedItem(firstError).focus();
            return;
        }
        const subject = encodeURIComponent('Вопрос о Software Engineering');
        const body = encodeURIComponent(['Имя: ' + values.name, 'Email: ' + values.email, '', values.message].join('\n'));
        setDraft('mailto:' + email + '?subject=' + subject + '&body=' + body);
    }

    function updateField(event) {
        const name = event.target.name;
        if (draft) setDraft('');
        if (errors[name]) setErrors(current => ({ ...current, [name]: undefined }));
    }

    return (
        <form className="feedback-form" noValidate onSubmit={prepareDraft} onChange={updateField}>
            <p>Форма подготовит письмо. Отправить его можно из почтового приложения.</p>
            {fields.map(({ name, label, type = 'text', min, max, autoComplete }) => {
                const id = 'feedback-' + name;
                const errorId = id + '-error';
                const controlProps = {
                    id,
                    name,
                    required: true,
                    minLength: min,
                    maxLength: max,
                    'aria-invalid': errors[name] ? true : undefined,
                    'aria-describedby': errors[name] ? errorId : undefined
                };
                return (
                    <div className="feedback-field" key={name}>
                        <label htmlFor={id}>{label}</label>
                        {name === 'message'
                            ? <textarea {...controlProps} rows={5} />
                            : <input {...controlProps} type={type} autoComplete={autoComplete} spellCheck={name === 'email' ? false : undefined} />}
                        {errors[name] ? <p className="feedback-error" id={errorId}>{errors[name]}</p> : null}
                    </div>
                );
            })}
            <button type="submit" className="editorial-button">Подготовить письмо</button>
            <div className="feedback-status" role="status">
                {draft ? 'Черновик готов к открытию в почтовом приложении.' : null}
            </div>
            {draft ? <a href={draft} className="editorial-link">Открыть почтовое приложение</a> : null}
        </form>
    );
}
