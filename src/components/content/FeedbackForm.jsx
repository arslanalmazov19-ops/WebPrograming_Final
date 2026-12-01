import { useTranslation } from 'react-i18next';
import { useState } from 'react';

const fields = [
    { name: 'name', label: 'form.name', min: 2, max: 100, autoComplete: 'name', error: 'form.nameError' },
    { name: 'email', label: 'form.email', type: 'email', max: 254, autoComplete: 'email', error: 'form.emailError' },
    { name: 'message', label: 'form.message', min: 10, max: 1000, error: 'form.messageError' }
];

export default function FeedbackForm({ email }) {
    const { t } = useTranslation();
    const [errors, setErrors] = useState({});
    const [draft, setDraft] = useState(null);
    const draftUrl = draft && 'mailto:' + email
        + '?subject=' + encodeURIComponent(t('form.subject'))
        + '&body=' + encodeURIComponent(t('form.body', draft));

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
            setDraft(null);
            controls.namedItem(firstError).focus();
            return;
        }
        setDraft(values);
    }

    function updateField(event) {
        const name = event.target.name;
        if (draft) setDraft(null);
        if (errors[name]) setErrors(current => ({ ...current, [name]: undefined }));
    }

    return (
        <form className="feedback-form" noValidate onSubmit={prepareDraft} onChange={updateField}>
            <p>{t('form.description')}</p>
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
                        <label htmlFor={id}>{t(label)}</label>
                        {name === 'message'
                            ? <textarea {...controlProps} rows={5} />
                            : <input {...controlProps} type={type} autoComplete={autoComplete} spellCheck={name === 'email' ? false : undefined} />}
                        {errors[name] ? <p className="feedback-error" id={errorId}>{t(errors[name])}</p> : null}
                    </div>
                );
            })}
            <button type="submit" className="editorial-button">{t('form.prepare')}</button>
            <div className="feedback-status" role="status">
                {draft ? t('form.ready') : null}
            </div>
            {draftUrl ? <a href={draftUrl} className="editorial-link">{t('form.open')}</a> : null}
        </form>
    );
}
