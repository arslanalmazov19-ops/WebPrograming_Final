import { useTranslation } from 'react-i18next';
import { useRef, useState } from 'react';

export default function TerminalPrompt({ history, onCommand, onDraftChange }) {
    const { t } = useTranslation();
    const [value, setValue] = useState('');
    const inputRef = useRef(null);
    const position = useRef(null);
    const draft = useRef('');

    function changeDraft(next) {
        setValue(next);
        onDraftChange?.(next);
    }

    function submit(event) {
        event.preventDefault();
        if (!value.trim()) return;
        onCommand(value);
        setValue('');
        position.current = null;
        inputRef.current?.focus();
    }

    function recall(event) {
        if (!history.length || event.nativeEvent.isComposing || event.altKey || event.ctrlKey || event.metaKey) return;
        if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return;
        event.preventDefault();

        const cursor = position.current ?? history.length;
        if (cursor === history.length && event.key === 'ArrowUp') draft.current = value;
        const step = event.key === 'ArrowUp' ? -1 : 1;
        const next = Math.max(0, Math.min(cursor + step, history.length));
        if (next === cursor) return;
        position.current = next === history.length ? null : next;
        changeDraft(next === history.length ? draft.current : history[next].command);
    }

    return (
        <>
            <form className="terminal-prompt" onSubmit={submit}>
                <span className="terminal-prefix" aria-hidden="true">se@college:~$</span>
                <label htmlFor="terminal-command" className="interactive-sr">{t('terminal.command')}</label>
                <input
                    ref={inputRef}
                    id="terminal-command"
                    name="command"
                    value={value}
                    onChange={event => changeDraft(event.target.value)}
                    onKeyDown={recall}
                    onBlur={() => { position.current = null; }}
                    aria-describedby="terminal-keyboard-help"
                    autoComplete="off"
                    autoCapitalize="off"
                    spellCheck={false}
                    maxLength={160}
                />
                <button type="submit" className="terminal-key">{t('terminal.submit')}</button>
            </form>
            <div className="terminal-history">
                <p id="terminal-keyboard-help">{t('terminal.keyboard')}</p>
                <details>
                    <summary>{t('terminal.history')}</summary>
                    {history.length ? (
                        <ol>
                            {history.map(({ id, command }) => (
                                <li key={id}>
                                    <button
                                        type="button"
                                        className="terminal-key"
                                        onClick={() => {
                                            position.current = null;
                                            changeDraft(command);
                                            inputRef.current?.focus();
                                        }}
                                    >
                                        {command}
                                    </button>
                                </li>
                            ))}
                        </ol>
                    ) : <p>{t('terminal.emptyHistory')}</p>}
                </details>
            </div>
        </>
    );
}
